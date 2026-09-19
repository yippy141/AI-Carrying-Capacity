import copy
import json
import math
import unittest
from pathlib import Path
from scripts.conversion.engine import baseline_input, read_inputs, simulate, safe_simulate, reproduce, validate_trajectory, milestone, canonical
from scripts.conversion.adapters import roundtrip
from scripts.run_conversion import presets, change
ROOT=Path(__file__).resolve().parents[2]

class ConversionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data=read_inputs(ROOT);cls.base=baseline_input(cls.data);cls.result=simulate(cls.base)
    def test_repeatability_and_roundtrip(self):
        self.assertEqual(self.result,simulate(json.loads(json.dumps(self.base))))
        self.assertEqual(self.result,reproduce(json.loads(json.dumps(self.result))))
    def test_tampered_result_rejected(self):
        r=copy.deepcopy(self.result);r['series']['us-project'][1]['output']['compute']+=1
        with self.assertRaisesRegex(ValueError,'does not reproduce'):reproduce(r)
    def test_units_and_versions_reject(self):
        for key,value in [('model_version','imaginary'),('schema_version','unknown')]:
            x=copy.deepcopy(self.base);x[key]=value
            self.assertEqual(safe_simulate(x)['status'],'failed')
        x=copy.deepcopy(self.base);x['parameters']['records'][0]['unit']='USD'
        self.assertIn('Unit mismatch',safe_simulate(x)['error'])
    def test_missing_not_zero(self):
        x=copy.deepcopy(self.base);change(x,'budget',None)
        r=safe_simulate(x);self.assertEqual(r['status'],'failed');self.assertIn('Not estimated',r['error'])
        self.assertIsNone(next(r for r in x['parameters']['records'] if r['id']=='wage_pass_through')['values']['us-project'])
    def test_no_double_allocation(self):
        x=copy.deepcopy(self.base);x['contract']['shares']['capital']=[.8,.5,.3]
        self.assertEqual(safe_simulate(x)['status'],'failed')
    def test_all_grid_ledgers_conserve(self):
        for x in presets(self.data):
            r=simulate(x)
            for actor,rows in r['series'].items():
                previous=rows[0]
                for row in rows[1:]:
                    l=row['resources'];self.assertGreaterEqual(l['unspent'],-1e-8)
                    self.assertAlmostEqual(sum(l['capital_spent'].values())+l['service_spent']+l['unspent'],l['budget_available'])
                    self.assertLessEqual(sum(l['engineering_used'].values()),l['engineering_available']+1e-8)
                    self.assertLessEqual(sum(l['power_used'].values()),l['power_available']+1e-8)
                    self.assertLessEqual(l['supplier_total_allocated'],l['supplier_capacity']+1e-8)
                    self.assertLessEqual(l['irradiation_total_allocated'],l['irradiation_capacity']+1e-8)
                    for k in ('compute','industry','science'):
                        pipe=row['pipelines'][k]
                        self.assertAlmostEqual(row['stock'][k],previous['stock'][k]-pipe['retired']+pipe['commissioned'])
                        old_pipeline=previous['pipelines'][k]['units'] if previous['pipelines'] else 0
                        self.assertAlmostEqual(pipe['units'],old_pipeline+pipe['orders']-pipe['commissioned'])
                        self.assertGreaterEqual(row['stock'][k],0);self.assertGreaterEqual(pipe['units'],0)
                    previous=row
    def test_no_pre_intervention(self):
        x=copy.deepcopy(self.base);change(x,'budget',48)
        r=simulate(x)
        for a in r['series']:
            self.assertEqual([s for s in r['series'][a] if s['time']<=2030],[s for s in self.result['series'][a] if s['time']<=2030])
    def test_no_operation_before_commissioning(self):
        x=copy.deepcopy(self.base)
        for k in ('compute','industry','science'):change(x,'opening_'+k,0,'all',2026)
        r=simulate(x)
        for a,rows in r['series'].items():
            self.assertTrue(all(row['output']['compute']==0 for row in rows if row['time']<=2027))
            self.assertTrue(all(row['output']['industry']==0 for row in rows if row['time']<=2027.5))
            self.assertTrue(all(row['exposure_fpy']==0 for row in rows if row['time']<=2030))
    def test_equal_actors_and_country_labels(self):
        x=copy.deepcopy(self.base);change(x,'opening_compute',16,'cn-project',2026)
        r=simulate(x);self.assertEqual(r['series']['us-project'],r['series']['cn-project'])
        for a in x['parameters']['actors']:a['label']='Arbitrary label';a['location']='Third country'
        self.assertEqual(simulate(x)['series'],r['series'])
    def test_no_investment_analytic_stock(self):
        x=copy.deepcopy(self.base);change(x,'budget',0,'all',2026);r=simulate(x)
        for a,rows in r['series'].items():
            self.assertAlmostEqual(rows[-1]['stock']['compute'],rows[0]['stock']['compute']*math.exp(-.12*14))
            self.assertEqual(r['summary'][a]['spend_million_usd'],0)
    def test_zero_power_despite_access(self):
        x=copy.deepcopy(self.base);change(x,'power',0,'all',2026);r=simulate(x)
        for rows in r['series'].values():
            self.assertTrue(all(s['output']['compute']==s['output']['industry']==s['exposure_fpy']==0 for s in rows))
    def test_nonbinding_power_unchanged_compute(self):
        x=copy.deepcopy(self.base);change(x,'power',20,'cn-project',2030);r=simulate(x)
        self.assertEqual([s['output']['compute'] for s in r['series']['cn-project']],[s['output']['compute'] for s in self.result['series']['cn-project']])
        self.assertGreater(r['summary']['cn-project']['final_output']['industry'],self.result['summary']['cn-project']['final_output']['industry'])
    def test_no_additional_ai_affects_labor_not_physical_dose(self):
        x=copy.deepcopy(self.base);change(x,'task_transfer',0,'all',2026);r=simulate(x)
        self.assertTrue(all(s['resources']['labor_uplift']==1 for s in r['series']['cn-project'][1:]))
        for row in r['series']['cn-project'][1:]:self.assertLessEqual(row['exposure_fpy'],3)
    def test_substitution_delay_and_budget(self):
        ps={x['preset_id']:x for x in presets(self.data)};r=simulate(ps['substitution']);fixed=simulate(ps['disruption'])
        rows=r['series']['cn-project']
        self.assertTrue(all(row['resources']['service_system_equivalents']==0 for row in rows[1:] if row['time']<=2031))
        self.assertGreater(sum(row['output']['compute'] for row in rows if 2031<row['time']<=2033),sum(row['output']['compute'] for row in fixed['series']['cn-project'] if 2031<row['time']<=2033))
    def test_shared_science_capacity_changes_result(self):
        x=copy.deepcopy(self.base);x['contract']['supplier']['irradiation_capacity_shares']=2;r=simulate(x)
        self.assertIsNone(self.result['summary']['us-project']['milestones']['science']['start_year'])
        self.assertIsNotNone(r['summary']['us-project']['milestones']['science']['start_year'])
    def test_censored_sustained_milestone(self):
        rows=[dict(time=2026+i*.25,output=dict(compute=v)) for i,v in enumerate([0,2,0,2,2])]
        self.assertEqual(milestone(rows,'compute',1,1,.25)['status'],'right-censored')
        self.assertEqual(milestone(rows,'compute',1,.5,.25)['start_year'],2026.5)
    def test_timestep_convergence(self):
        runs=[]
        for dt in (.25,.125,.0625):
            x=copy.deepcopy(self.base);x['contract']['dt']=dt;runs.append(simulate(x))
        for a in self.base['contract']['actor_ids']:
            for k in ('compute','industry'):
                coarse=runs[0]['summary'][a]['cumulative'][k];fine=runs[-1]['summary'][a]['cumulative'][k]
                self.assertLess(abs(coarse-fine)/fine,.05)
            self.assertLess(abs(runs[0]['summary'][a]['exposure_fpy']-runs[-1]['summary'][a]['exposure_fpy']),.15)
    def test_real_import_roundtrip_no_future_fabrication(self):
        data=json.loads((ROOT/'research/strategic-futures/conversion-v1/metr-import.json').read_text())
        self.assertEqual(roundtrip(data),data)
        self.assertEqual(data['observations'][0]['value'],11.395377)
        with self.assertRaisesRegex(ValueError,'does not cover'):validate_trajectory(data,2026,2040)
        x=copy.deepcopy(self.base);x['trajectory']=data;self.assertEqual(safe_simulate(x)['status'],'failed')
    def test_synthetic_namespace_is_separate(self):
        x=copy.deepcopy(self.base);x['trajectory']['id']='synthetic:test-only';x['trajectory']['namespace']='synthetic'
        self.assertEqual(simulate(x)['inputs']['trajectory']['namespace'],'synthetic')
    def test_reference_benchmark_replication(self):
        x=copy.deepcopy(self.base)
        for key,value in [('opening_compute',1),('budget',0),('compute_availability',1),('compute_retirement',0)]:change(x,key,value,'all',2026)
        r=simulate(x)
        self.assertAlmostEqual(r['series']['us-project'][1]['output']['compute'],21605.79)
        self.assertAlmostEqual(r['summary']['us-project']['cumulative']['compute'],21605.79*14*365.25*86400/1e9)
    def test_lead_regimes_emerge(self):
        ps={x['preset_id']:x for x in presets(self.data)}
        baseline=self.result['differences']['compute']['final_output_difference']
        reversal=simulate(ps['investment'])['differences']['compute']['final_output_difference']
        tie=simulate(ps['equal-actors'])['differences']['compute']['final_output_difference']
        self.assertGreater(baseline,0);self.assertLess(reversal,0);self.assertEqual(tie,0)
        self.assertLess(baseline,self.result['series']['us-project'][0]['output']['compute']-self.result['series']['cn-project'][0]['output']['compute'])
    def test_review_corrections(self):
        for key in ('capacity_system_equivalents','irradiation_capacity_shares'):
            for v in (-1,float('nan')):
                x=copy.deepcopy(self.base);x['contract']['supplier'][key]=v
                self.assertEqual(safe_simulate(x)['status'],'failed')
        for key in ('exposure_required','analysis_work','analysis_floor'):
            x=copy.deepcopy(self.base);change(x,key,.1,year=2035)
            self.assertIn('campaign requirements',safe_simulate(x)['error'])
        for key,v in [('domestic_development_uplift',2),('wage_pass_through',.5)]:
            x=copy.deepcopy(self.base);change(x,key,v)
            self.assertEqual(safe_simulate(x)['status'],'failed')
        x=copy.deepcopy(self.base);x['policy']['rolling_acceptance']=True;r=simulate(x)
        for rows in r['series'].values():
            for before,after in zip(rows,rows[1:]):
                if before['exposure_fpy']<1.5:self.assertEqual(after['analysis_ey'],0)
    def test_coupled_disabled(self):
        x=copy.deepcopy(self.base);x['contract']['closure']='coupled';self.assertIn('not implemented',safe_simulate(x)['error'])

if __name__=='__main__':unittest.main()
