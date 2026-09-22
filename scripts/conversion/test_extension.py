"""Mechanism tests: constraints, conservation and falsifiable countercases."""
import copy
import hashlib
import json
import unittest
from pathlib import Path
from scripts.conversion.extension import simulate,validate,canonical,experiment,reproduce
from scripts.run_conversion_v2 import baseline
ROOT=Path(__file__).resolve().parents[2]

class ExtensionTests(unittest.TestCase):
    def setUp(self):self.x=baseline()
    def run_model(self,fn=None):
        if fn:fn(self.x)
        return simulate(self.x)
    def test_symmetry_and_label_permutation(self):
        r=simulate(self.x);self.assertEqual(r['series']['a'],r['series']['b'])
        for a in self.x['actors']:a['label']='Changed arbitrary nationality label'
        self.x['actors'].reverse();rr=simulate(self.x)
        self.assertEqual(r['series'],rr['series'])
    def test_reproduction_and_input_unchanged(self):
        before=canonical(self.x);r=simulate(self.x);self.assertEqual(before,canonical(self.x));self.assertEqual(r,reproduce(r))
        r['summary']['a']['final']['software']+=1
        with self.assertRaises(ValueError):reproduce(r)
    def test_reference_engine_immutable(self):
        manifest=json.loads((ROOT/'reports/conversion-v2/review/ai-conversion-model-before-manifest.json').read_text())
        for p in manifest['files']:
            if p['path'].startswith(('scripts/conversion/','public/reader/conversion-v1/','research/strategic-futures/conversion-v1/')):
                self.assertEqual(hashlib.sha256((ROOT/p['path']).read_bytes()).hexdigest(),p['sha256'],p['path'])
    def test_every_interval_conserves_resources(self):
        for a in self.x['actors']:a.update(route_success=True)
        self.x['shared'].update(shock=True,substitute=True,source_slots=2)
        r=simulate(self.x)
        for rows in r['series'].values():
            for row in rows:
                l=row['ledger'];self.assertGreaterEqual(l['cash_unspent'],-1e-8);self.assertGreaterEqual(l['staff_unspent'],-1e-8)
                self.assertLessEqual(sum(l['power_used']),l['power']+1e-9)
                self.assertAlmostEqual(l['budget'],l['staff_cost']+sum(l['cash_used'])+l['cash_unspent'])
                self.assertLessEqual(l['source_total'],2+1e-8);self.assertLessEqual(l['service_total'],self.x['shared']['service_capacity']+1e-8)
                self.assertLessEqual(l['drive_kits_used'],l['drive_kits_available']+1e-8)
                self.assertLessEqual(l['attempt_reference_tokens']+l['research_reference_tokens'],row['output']['compute']*365.25*86400*self.x['dt']*.25+1.)
    def test_failed_attempts_charge_full_resources(self):
        for a in self.x['actors']:a.update(anchor_success=0)
        r=simulate(self.x)
        for row in r['series']['a']:
            self.assertEqual(row['tasks']['valid'],0);self.assertEqual(row['output']['software'],0)
            self.assertEqual(row['ledger']['failed_attempts'],row['tasks']['attempts'])
            self.assertAlmostEqual(row['ledger']['attempt_reference_tokens'],row['tasks']['attempts']*self.x['actors'][0]['parameters']['tokens_per_attempt'])
        self.assertGreater(r['summary']['a']['cumulative']['operating_cost'],0)
    def test_capability_is_not_hardware(self):
        r=simulate(self.x);self.x['actors'][0]['parameters']['capability_odds']=2.;s=simulate(self.x)
        self.assertEqual(r['series']['a'][0]['stock'],s['series']['a'][0]['stock'])
        self.assertGreater(s['summary']['a']['cumulative']['deployed'],r['summary']['a']['cumulative']['deployed'])
        self.assertEqual(s['summary']['b'],r['summary']['b'])
    def test_no_pre_intervention_capability_effects(self):
        r=simulate(self.x);self.x['actors'][0]['parameters']['capability_odds']=2.;s=simulate(self.x)
        self.assertEqual([v for v in r['series']['a'] if v['time']<=2030],[v for v in s['series']['a'] if v['time']<=2030])
    def test_allocation_is_consequential(self):
        r=simulate(self.x);self.x['actors'][0]['schedule']='deployment-first';s=simulate(self.x)
        self.assertNotEqual(r['summary']['a']['cumulative']['deployed'],s['summary']['a']['cumulative']['deployed'])
        self.assertNotEqual(r['summary']['a']['cumulative']['industry'],s['summary']['a']['cumulative']['industry'])
    def test_matched_2x2(self):
        r=experiment(self.x);vals=[q['result']['a'] for q in r]
        self.assertEqual([(q['capability_changed'],q['conversion_changed']) for q in r],[(False,False),(True,False),(False,True),(True,True)])
        self.assertGreater(vals[1],vals[0]);self.assertGreater(vals[2],vals[0]);self.assertGreater(vals[3],vals[2])
    def test_no_automatic_discovery_and_conditional_failure(self):
        r=simulate(self.x);self.assertEqual(r['summary']['a']['route_stage'],'proposal')
        self.x['actors'][0].update(route_success=True,route_failure='qualification');s=simulate(self.x)
        self.assertEqual(s['summary']['a']['route_stage'],'qualification')
        self.assertTrue(s['series']['a'][-1]['route']['failed']);self.assertGreater(s['summary']['a']['cumulative']['route_cost'],0)
    def test_route_needs_specialist_test_capacity(self):
        a=self.x['actors'][0];a.update(route_success=True);a['parameters']['test_slots']=0
        r=simulate(self.x);self.assertEqual(r['summary']['a']['route_stage'],'replication')
    def test_route_requires_work_money_time_before_use(self):
        self.x['actors'][0].update(route_success=True);r=simulate(self.x);rows=r['series']['a'];events=r['summary']['a']['route_events']
        self.assertEqual(len(events),5)
        for prev,cur in zip(events,events[1:]):self.assertGreater(cur['completed'],prev['completed'])
        deployed=events[-1]['completed']
        for row in rows:
            if row['time']<=deployed:self.assertLessEqual(row['ledger']['drive_kits_available'],2*self.x['dt']+1e-9)
    def test_indivisible_specimen_no_twofold_dose(self):
        self.x['shared']['source_slots']=4;r=simulate(self.x)
        for row in r['series']['a']:self.assertLessEqual(row['science']['exposure_gain'],self.x['dt']+1e-9)
        self.assertEqual(r['series']['a'],r['series']['b'])
    def test_no_exposure_before_facility(self):
        r=simulate(self.x)
        self.assertTrue(all(v['science']['exposure']==0 for v in r['series']['a'] if v['time']<=2032))
    def test_admissibility_not_exposure_equivalence(self):
        self.x['shared'].update(source_slots=2,source_ready=2026)
        self.x['technology'].update(required_exposure=.1,analysis_work=.1)
        for a in self.x['actors']:a['science_admissible']=False
        r=simulate(self.x);self.assertEqual(r['summary']['a']['science_acceptance']['status'],'right-censored')
        self.assertEqual(r['series']['a'][-1]['science']['phase'],'admissibility-unverified')
        self.x['actors'][0]['science_admissible']=True;s=simulate(self.x);self.assertIsNotNone(s['summary']['a']['science_acceptance']['year'])
    def test_benefits_have_access_and_purchasing_bounds(self):
        self.x['actors'][0]['parameters']['access']=0.;r=simulate(self.x)
        self.assertGreater(r['summary']['a']['final']['software'],0);self.assertEqual(r['summary']['a']['final']['access'],0)
        for row in r['series']['b']:self.assertLessEqual(row['ledger']['purchaser_payment'],self.x['technology']['purchaser_budget']*self.x['dt']+1e-9)
    def test_scarce_source_and_receiving_capacity(self):
        self.x['shared'].update(shock=True,substitute=True,service_capacity=1.)
        self.x['technology']['receiver_capacity']=.2;r=simulate(self.x)
        for rows in r['series'].values():
            for row in rows:self.assertLessEqual(row['ledger']['service_systems'],.2+1e-9)
    def test_invalid_and_unsupported_inputs_fail_closed(self):
        for field,value in [('budget',float('nan')),('power',-1),('capability_odds',True),('transfer',2)]:
            x=copy.deepcopy(self.x);x['actors'][0]['parameters'][field]=value
            with self.assertRaises(ValueError):validate(x)
        for fn in (lambda x:x.update(closure='coupled'),lambda x:x.update(author_adopted=True),lambda x:x.update(foo=1),lambda x:x['actors'][0]['parameters'].update(unknown=1)):
            x=copy.deepcopy(self.x);fn(x)
            with self.assertRaises(ValueError):validate(x)
    def test_science_and_event_refinement_separate_from_cumulative(self):
        runs=[]
        for dt in (.25,.125,.0625):
            x=copy.deepcopy(self.x);x['dt']=dt;r=simulate(x);runs.append(r['summary']['a'])
        coarse,fine=runs[0],runs[-1]
        self.assertLess(abs(coarse['cumulative']['deployed']/fine['cumulative']['deployed']-1),.08)
        self.assertEqual(coarse['software_1000_year'],fine['software_1000_year'])
        self.assertEqual(coarse['science_acceptance']['status'],fine['science_acceptance']['status'])
    def test_review_arrivals_are_not_binding_backlog(self):
        r=simulate(self.x)
        row=r['series']['a'][1]
        self.assertGreater(row['tasks']['valid_queue'],0)
        self.assertEqual(row['constraints']['review'],'nonbinding')
    def test_service_aggregate_is_actual_delivery(self):
        self.x['shared'].update(shock=True,substitute=True)
        self.x['technology']['service_integration_hours']=100000.
        r=simulate(self.x)
        for a,b in zip(r['series']['a'],r['series']['b']):
            self.assertAlmostEqual(a['ledger']['service_total'],a['ledger']['service_systems']+b['ledger']['service_systems'])
    def test_science_needs_operating_and_examination_complements(self):
        self.x['shared']['source_slots']=2.
        self.x['actors'][0]['parameters'].update(budget=60.,engineers=80.,power=20.)
        r=simulate(self.x);accepted=r['summary']['a']['science_acceptance']['year']
        self.assertIsNotNone(accepted)
        row=next(row for row in r['series']['a'] if row['science']['accepted'])
        self.assertGreaterEqual(row['science']['exposure'],self.x['technology']['required_exposure'])
        self.assertGreaterEqual(row['science']['analysis'],self.x['technology']['analysis_work'])
        self.assertGreaterEqual(accepted,row['science']['exposure_complete']+self.x['technology']['analysis_floor'])
        self.x['actors'][0]['science_admissible']=False
        self.assertIsNone(simulate(self.x)['summary']['a']['science_acceptance']['year'])
    def test_browser_numeric_roundtrip_preserves_identity(self):
        from scripts.conversion.extension import normalize_numbers
        r=simulate(self.x);rr=simulate(normalize_numbers(self.x))
        self.assertEqual(r,rr)
        self.assertEqual(r['input_hash'],reproduce(r)['input_hash'])
    def test_receiving_rejection_consumes_review_without_deployment(self):
        self.x['actors'][0]['parameters']['review_pass']=0.
        r=simulate(self.x)
        self.assertEqual(r['summary']['a']['final']['software'],0)
        self.assertGreater(sum(row['tasks']['review_rejected'] for row in r['series']['a']),0)
        self.assertGreater(sum(row['ledger']['staff_used'][2] for row in r['series']['a']),0)
    def test_benchmark_transformation_and_holdout(self):
        evidence=self.x['evidence'];fixture=json.loads((ROOT/'research/strategic-futures/conversion-v2/benchmark-extract.json').read_text())
        for rec,obs in zip(fixture['records'],evidence['observations']):
            d=rec['instances'];self.assertEqual(len(d),500);self.assertEqual(sum(r['resolved'] for r in d.values()),obs['resolved']);self.assertEqual(obs['pass_fraction'],obs['resolved']/len(d))
            self.assertAlmostEqual(sum(r['cost'] for r in d.values()),obs['cost'])
            ids=sorted(d,key=lambda v:hashlib.sha256(v.encode()).hexdigest());held=ids[:100]
            self.assertEqual(sum(d[i]['resolved'] for i in held),obs['holdout']['test_pass'])
            self.assertEqual(hashlib.sha256(('\n'.join(held)+'\n').encode()).hexdigest(),obs['holdout']['held_ids_sha256'])

if __name__=='__main__':unittest.main()
