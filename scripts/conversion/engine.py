"""FINF's single authoritative conditional conversion kernel (stdlib only).

No country-specific branches. Amounts in millions of USD, MW, engineer-years,
reference systems, task cell-hours, and specimen-campaign full-power years.
See docs/CONVERSION_MODEL.md for equations, closure and limits.
"""
from __future__ import annotations
import copy
import hashlib
import json
import math
from pathlib import Path

VERSION = 'conversion-1.0.0'
SCHEMA = 'conversion-run-1'
PATHWAYS = ('compute', 'industry', 'science')
UNITS = {
    'budget':'million USD/year', 'engineers':'engineer-years/year', 'power':'MW',
    'opening_compute':'8-GPU reference systems', 'opening_industry':'qualified handling cells',
    'opening_science':'irradiation service shares',
    'compute_cost':'million USD/reference system','industry_cost':'million USD/cell','science_cost':'million USD/service share',
    'compute_labor':'engineer-years/system','industry_labor':'engineer-years/cell','science_labor':'engineer-years/service share',
    'compute_delay':'years','industry_delay':'years','science_delay':'years',
    'compute_retirement':'1/year','industry_retirement':'1/year','science_retirement':'1/year',
    'reference_tokens':'output tokens/s/system','compute_power':'MW/system','industry_power':'MW/cell','science_power':'MW/service share',
    'compute_availability':'fraction','industry_availability':'fraction','science_availability':'fraction',
    'industry_hours':'hours/year/cell','compute_demand':'output tokens/s','industry_demand':'useful cell-hours/year',
    'exposure_required':'full-power years','analysis_work':'engineer-years','analysis_floor':'years',
    'task_transfer':'fraction','labor_uplift_cap':'ratio','imported_hardware_share':'fraction',
    'service_price':'million USD/system-equivalent-year','substitute_performance':'fraction','adaptation_delay':'years',
    'domestic_development_uplift':'ratio','wage_pass_through':'fraction',
}
POSITIVE = {k for k in UNITS if k.endswith(('_cost','_labor','_power'))} | {
    'reference_tokens','exposure_required','analysis_work','analysis_floor','service_price','labor_uplift_cap'}
OPTIONAL = {'wage_pass_through'}

def canonical(obj):
    return json.dumps(obj, sort_keys=True, separators=(',', ':'), allow_nan=False)

def digest(obj):
    return hashlib.sha256(canonical(obj).encode()).hexdigest()

def read_inputs(root: Path):
    base = root/'research/strategic-futures/conversion-v1'
    return {name: json.loads((base/f'{name}.json').read_text()) for name in ('contract','parameters','sources','trajectories')}

def baseline_input(data):
    return dict(schema_version=SCHEMA, model_version=VERSION, data_version=data['parameters']['version'],
                label='Opening compute lead · common conversion conditions', preset_id='baseline',
                contract=copy.deepcopy(data['contract']), parameters=copy.deepcopy(data['parameters']),
                source_version=data['sources']['version'], source_records=copy.deepcopy(data['sources']['sources']),
                trajectory=copy.deepcopy(next(t for t in data['trajectories']['trajectories'] if t['id']=='scenario:intermediate')),
                changes=[], policy=dict(allocation='fixed', structure='fixed-complements', shock=None,
                                        service_fraction=0.3, rolling_acceptance=False, allocation_actor='all'),
                status='private-provisional', author_adopted=False)

def validate(x):
    if x['schema_version'] != SCHEMA or x['model_version'] != VERSION:
        raise ValueError('Unrecognized schema/model version')
    c=x['contract']
    if c['closure'] != 'conditional-extension':
        raise ValueError('Coupled feedback is not implemented; no silent fallback')
    if c['model_version'] != VERSION or c['schema_version'] != SCHEMA or c['data_version'] != x['data_version'] or x['parameters']['version'] != x['data_version']:
        raise ValueError('Version contract mismatch')
    if x['author_adopted'] or x['status'] != 'private-provisional':
        raise ValueError('Kernel cannot manufacture author approval')
    dt=c['dt']
    for field in ('start','end','dt'):
        if isinstance(c[field],bool) or not isinstance(c[field],(int,float)) or not math.isfinite(c[field]):raise ValueError('Nonfinite time grid')
    for field in ('capacity_system_equivalents','irradiation_capacity_shares'):
        v=c['supplier'][field]
        if isinstance(v,bool) or not isinstance(v,(int,float)) or not math.isfinite(v) or v<0:raise ValueError('Invalid shared supplier capacity')
    if not math.isfinite(dt) or not 0 < dt <= .5 or c['end'] <= c['start'] or abs(round((c['end']-c['start'])/dt)*dt-(c['end']-c['start']))>1e-8:
        raise ValueError('Invalid time grid')
    ids=c['actor_ids']
    if len(ids)<2 or len(set(ids)) != len(ids) or set(ids) != {a['id'] for a in x['parameters']['actors']}:
        raise ValueError('Distinct actors required')
    for resource,shares in c['shares'].items():
        if resource not in ('capital','engineering','power') or len(shares)!=3 or any(not math.isfinite(v) or v<0 for v in shares) or sum(shares)>1+1e-9:
            raise ValueError('Invalid or double-allocated resource shares')
    if set(c['shares']) != {'capital','engineering','power'}: raise ValueError('Missing shared resource')
    rows=x['parameters']['records']
    if len({r['id'] for r in rows})!=len(rows) or {r['id'] for r in rows}!=set(UNITS):
        raise ValueError('Parameter contract missing/duplicate/unknown')
    sources={s['id'] for s in x['source_records']}
    for r in rows:
        if r['unit'] != UNITS[r['id']]: raise ValueError(f"Unit mismatch: {r['id']}")
        if r['source_id'] not in sources or set(r['values']) != set(ids): raise ValueError('Source/actor foreign key')
        for v in r['values'].values(): check_value(r['id'],v)
    for ch in x['changes']:
        if set(ch)!={'actor','parameter','value','from_year'} or ch['actor'] not in ids+['all'] or ch['parameter'] not in UNITS:
            raise ValueError('Invalid parameter intervention')
        check_value(ch['parameter'],ch['value'])
        if not c['start']<=ch['from_year']<=c['end']: raise ValueError('Intervention outside run')
        if (ch['parameter'].startswith('opening_') or ch['parameter'] in ('exposure_required','analysis_work','analysis_floor')) and ch['from_year'] != c['start']: raise ValueError('Opening stocks/campaign requirements cannot be changed after initialization')
    policy=x['policy']
    if set(policy)!={'allocation','structure','shock','service_fraction','rolling_acceptance','allocation_actor'}:raise ValueError('Unknown/missing policy field')
    if policy['allocation_actor'] not in ids+['all'] or not isinstance(policy['rolling_acceptance'],bool):raise ValueError('Invalid policy scope/acceptance flag')
    if policy['allocation'] not in ('fixed','responsive','industrial-priority','science-priority') or policy['structure'] not in ('fixed-complements','service-substitution'):
        raise ValueError('Unknown policy/structure')
    if not 0<=policy['service_fraction']<=1: raise ValueError('Invalid service fraction')
    s=policy['shock']
    if s and (set(s)!={'actor','start','end','hardware_fraction','power_fraction'} or s['actor'] not in ids or s['start']>=s['end'] or not 0<=s['hardware_fraction']<=1 or not 0<=s['power_fraction']<=1):
        raise ValueError('Invalid disruption')
    validate_trajectory(x['trajectory'], c['start'], c['end'])
    for m in c['milestones'].values():
        if not all(isinstance(m[k],(int,float)) and math.isfinite(m[k]) for k in ('threshold','sustain_years')) or m['threshold']<=0 or m['sustain_years']<0: raise ValueError('Invalid milestone')

def check_value(key,v):
    if key=='wage_pass_through' and v is not None:raise ValueError('Distribution transmission not implemented; must remain not estimated')
    if key=='domestic_development_uplift' and v != 1:raise ValueError('Domestic development held fixed; alternative not implemented')
    if v is None:
        if key not in OPTIONAL: raise ValueError(f'Not estimated: {key}; supply an explicit assumption')
        return
    if isinstance(v,bool) or not isinstance(v,(int,float)) or not math.isfinite(v) or v<0:
        raise ValueError(f'Nonfinite/negative parameter {key}')
    if UNITS[key]=='fraction' and v>1 or key in POSITIVE and v<=0 or key=='labor_uplift_cap' and v<1:
        raise ValueError(f'Out of range {key}')
    if key=='industry_hours' and v>8784: raise ValueError('Hours exceed calendar year')

def validate_trajectory(path,start=None,end=None):
    if path['namespace'] not in ('scenario','synthetic','external-measurement','external-forecast'):
        raise ValueError('Unknown upstream namespace')
    if path['metric']!='task_horizon_minutes' or path['unit'] not in ('human-task minutes at stipulated 50% success','human-task minutes at 50% success'):
        raise ValueError('Unsupported upstream metric/unit; explicit adapter required')
    if path['interpolation'] not in ('log-linear','none'): raise ValueError('Unsupported interpolation')
    pts=path['points']
    if len(pts)<2 or any(not math.isfinite(p['year']) or not math.isfinite(p['value']) or p['value']<=0 for p in pts) or any(a['year']>=b['year'] for a,b in zip(pts,pts[1:])):
        raise ValueError('Invalid upstream points')
    if start is not None and (pts[0]['year']>start or pts[-1]['year']<end or path['interpolation']=='none'):
        raise ValueError('Upstream does not cover run; no implicit forecast/extrapolation')
    if path['namespace'].startswith('external') and not path.get('source_sha256'):
        raise ValueError('Unpinned external input')

def horizon(path,t):
    for a,b in zip(path['points'],path['points'][1:]):
        if a['year']-1e-8<=t<=b['year']+1e-8:
            f=(t-a['year'])/(b['year']-a['year'])
            return math.exp(math.log(a['value'])*(1-f)+math.log(b['value'])*f)
    raise ValueError('No upstream extrapolation')

def parameters_at(x,actor,t):
    p={r['id']:r['values'][actor] for r in x['parameters']['records']}
    for ch in x['changes']:
        if ch['actor'] in ('all',actor) and t>=ch['from_year']-1e-8: p[ch['parameter']]=ch['value']
    return p

def resource_shares(x,t,previous,actor):
    shares=copy.deepcopy(x['contract']['shares'])
    if t<2030 or x['policy']['allocation_actor'] not in ('all',actor): return shares
    if x['policy']['allocation']=='industrial-priority':
        shares['capital']=[.25,.5,.25]; shares['engineering']=[.2,.6,.2]
    if x['policy']['allocation']=='science-priority':
        shares['capital']=[.25,.15,.6]; shares['engineering']=[.2,.2,.6]
    # Bounded response to past compute demand unmet. Actor-specific, one-step lag.
    if x['policy']['allocation']=='responsive' and previous and previous['unmet']['compute']>0:
        shares['capital']=[.6,.2,.2]; shares['engineering']=[.55,.25,.2]
    return shares

def milestone(series,key,threshold,sustain,dt):
    first=None;held=0
    # Rows represent interval-average service on [time-dt,time), except initialization.
    for row in series[1:]:
        v=row['output'][key]
        if key=='science' and v is not None and v>=threshold:
            return dict(status='reached',start_year=row['time'],confirmed_year=row['time'],threshold=threshold,sustain_years=0)
        if v is None or v<threshold-1e-9: first=None;held=0
        else:
            if first is None: first=row['time']-dt
            held+=dt
            if held+1e-9>=sustain:
                return dict(status='reached',start_year=first,confirmed_year=row['time'],threshold=threshold,sustain_years=sustain)
    return dict(status='right-censored',start_year=None,confirmed_year=None,threshold=threshold,sustain_years=sustain)

def simulate(raw):
    x=copy.deepcopy(raw); validate(x)
    c=x['contract'];dt=c['dt'];actors=c['actor_ids'];start=c['start'];end=c['end']
    state={};series={a:[] for a in actors}; totals={a:{k:0. for k in PATHWAYS} for a in actors}
    spend={a:0. for a in actors};retired={a:{k:0. for k in PATHWAYS} for a in actors}
    for a in actors:
        p=parameters_at(x,a,start)
        state[a]=dict(stock={k:p['opening_'+k] for k in PATHWAYS}, pipeline={k:[] for k in PATHWAYS}, exposure=0.,analysis=0.,exposure_completed=None,accepted=False,analysis_started=None)
        outputs=dict(compute=min(p['compute_demand'],min(state[a]['stock']['compute'],p['power']*c['shares']['power'][0]/p['compute_power'])*p['reference_tokens']*p['compute_availability']), industry=min(p['industry_demand'],min(state[a]['stock']['industry'],p['power']*c['shares']['power'][1]/p['industry_power'])*p['industry_hours']*p['industry_availability']),science=0.)
        series[a].append(dict(time=start,output=outputs,cumulative=copy.deepcopy(totals[a]),stock=copy.deepcopy(state[a]['stock']),exposure_fpy=0,analysis_ey=0,accepted=False,unmet=dict(compute=p['compute_demand']-outputs['compute'],industry=p['industry_demand']-outputs['industry']),constraints={},resources=None,pipelines=None))
    for n in range(round((end-start)/dt)):
        t=start+n*dt
        ps={a:parameters_at(x,a,t) for a in actors}
        shares={a:resource_shares(x,t,series[a][-1],a) for a in actors}
        # Global supplier capacity is allocated once across simultaneous requests.
        requests={a:0. for a in actors};shock=x['policy']['shock']
        for a in actors:
            if x['policy']['structure']=='service-substitution' and shock and a==shock['actor'] and shock['start']+ps[a]['adaptation_delay']<=t<shock['end']:
                requests[a]=ps[a]['budget']*shares[a]['capital'][0]*x['policy']['service_fraction']/ps[a]['service_price']
        supplier_scale=min(1,c['supplier']['capacity_system_equivalents']/sum(requests.values())) if sum(requests.values()) else 1
        services={a:requests[a]*supplier_scale for a in actors}
        irradiation_requests={a:min(1,state[a]['stock']['science']) if state[a]['exposure']<ps[a]['exposure_required'] else 0. for a in actors}
        irradiation_scale=min(1,c['supplier']['irradiation_capacity_shares']/sum(irradiation_requests.values())) if sum(irradiation_requests.values()) else 1.
        irradiation_slots={a:irradiation_requests[a]*irradiation_scale for a in actors}
        for a in actors:
            p=ps[a];s=state[a];sh=shares[a]
            exposure_at_start=s['exposure']
            active_shock=bool(shock and a==shock['actor'] and shock['start']<=t<shock['end'])
            hardware=shock['hardware_fraction'] if active_shock else 1.
            power_total=p['power']*(shock['power_fraction'] if active_shock else 1.)
            uplift=min(p['labor_uplift_cap'],1+p['task_transfer']*max(0,math.log2(horizon(x['trajectory'],t)/horizon(x['trajectory'],start))))
            service_spend=services[a]*p['service_price']*dt
            commissioned={k:0. for k in PATHWAYS};order_units={};retirement_step={};labor_used={};capex={};power_used={};bounds={};out={};pipeline_state={}
            # Operate stocks already commissioned at the start of this interval.
            for j,k in enumerate(PATHWAYS):
                rate=p[k+'_retirement'];survival=math.exp(-rate*dt)
                mean_stock=s['stock'][k]*((1-survival)/(rate*dt) if rate else 1)
                retirement_step[k]=s['stock'][k]*(1-survival);retired[a][k]+=retirement_step[k]
                s['stock'][k]*=survival
                power_bound=power_total*sh['power'][j]/p[k+'_power']
                if k=='compute':
                    capacity=min(mean_stock,power_bound);rate_out=capacity*p['reference_tokens']*p['compute_availability']
                    service_rate=services[a]*p['reference_tokens']*p['compute_availability']*p['substitute_performance']
                    out[k]=min(p['compute_demand'],rate_out+service_rate)
                    bounds[k]={'installed':mean_stock,'power':power_bound,'demand':max(0,p['compute_demand']-service_rate)/p['reference_tokens']/max(p['compute_availability'],1e-30)}
                    power_used[k]=min(capacity, max(0,out[k]-service_rate)/p['reference_tokens']/max(p['compute_availability'],1e-30))*p[k+'_power']
                elif k=='industry':
                    capacity=min(mean_stock,power_bound,p['industry_demand']/max(p['industry_hours']*p['industry_availability'],1e-30))
                    out[k]=capacity*p['industry_hours']*p['industry_availability']
                    bounds[k]={'installed':mean_stock,'power':power_bound,'demand':p['industry_demand']/max(p['industry_hours']*p['industry_availability'],1e-30)}
                    power_used[k]=capacity*p[k+'_power']
                else:
                    capacity=min(mean_stock,power_bound,irradiation_slots[a],1.)
                    rate_out=capacity*p['science_availability'] if s['exposure']<p['exposure_required'] else 0.
                    exposure_gain=max(0,min(max(0,p['exposure_required']-s['exposure']),rate_out*dt))
                    s['exposure']+=exposure_gain
                    if s['exposure']>=p['exposure_required']-1e-9 and s['exposure_completed'] is None: s['exposure_completed']=t+dt
                    power_used[k]=(exposure_gain/dt/max(p['science_availability'],1e-30))*p[k+'_power']
                    bounds[k]={'installed':mean_stock,'power':power_bound,'one_specimen':1.,'shared_source_slot':irradiation_slots[a]}
                # New orders buy finite units. Interruption limits admissible orders,
                # never retroactively deletes installed stock or paid inventory.
                available_capital=p['budget']*dt*sh['capital'][j]-(service_spend if k=='compute' else 0.)
                accessibility=(1-p['imported_hardware_share'])+p['imported_hardware_share']*hardware if k=='compute' else 1.
                units=max(0,available_capital)/p[k+'_cost']*accessibility
                if k=='science': units=min(units,max(0,1-s['stock'][k]-sum(q['units'] for q in s['pipeline'][k])))
                order_units[k]=units;capex[k]=units*p[k+'_cost']
                if units>1e-12:
                    s['pipeline'][k].append(dict(units=units,remaining=units*p[k+'_labor'],earliest=t+p[k+'_delay'],ordered=t))
                labor_capacity=p['engineers']*dt*sh['engineering'][j];effective=labor_capacity*uplift;used=0.
                # Post-exposure acceptance gets first claim on this pathway's labor.
                # Alternative rolling route may begin after half of target exposure;
                # full exposure and minimum post-exposure floor are still required.
                eligible_analysis=s['exposure_completed'] is not None and s['exposure_completed']<=t+1e-9 or x['policy']['rolling_acceptance'] and exposure_at_start>=p['exposure_required']/2
                if k=='science' and eligible_analysis and not s['accepted']:
                    if s['analysis_started'] is None:s['analysis_started']=t
                    take=min(effective,max(0,p['analysis_work']-s['analysis']));s['analysis']+=take;effective-=take;used+=take
                remaining=[]
                for q in s['pipeline'][k]:
                    work=min(effective,q['remaining']);q['remaining']-=work;effective-=work;used+=work
                    if q['remaining']<1e-9 and t+dt>=q['earliest']-1e-9:
                        commissioned[k]+=q['units']
                    else:remaining.append(q)
                s['pipeline'][k]=remaining;s['stock'][k]+=commissioned[k]
                labor_used[k]=used/uplift
                pipeline_state[k]=dict(units=sum(q['units'] for q in remaining),remaining_engineer_years=sum(q['remaining'] for q in remaining),orders=units,commissioned=commissioned[k],retired=retirement_step[k])
            # Qualification is discrete evidence acceptance, never electricity output.
            if s['exposure_completed'] is not None and s['analysis']>=p['analysis_work']-1e-9 and t+dt>=s['exposure_completed']+p['analysis_floor']-1e-9:
                s['accepted']=True
            out['science']=1. if s['accepted'] else 0.
            totals[a]['compute']+=out['compute']*dt*365.25*86400/1e9
            totals[a]['industry']+=out['industry']*dt
            # Cumulative science is exposure, not a summed stock of accepted campaigns.
            totals[a]['science']=s['exposure']
            step_spend=sum(capex.values())+service_spend;spend[a]+=step_spend
            resources=dict(budget_available=p['budget']*dt,capital_spent=capex,service_spent=service_spend,unspent=p['budget']*dt-step_spend,
                           engineering_available=p['engineers']*dt,engineering_used=labor_used,engineering_unallocated=p['engineers']*dt-sum(labor_used.values()),
                           power_available=power_total,power_used=power_used,power_unallocated=power_total-sum(power_used.values()),shares=sh,
                           service_system_equivalents=services[a],supplier_total_allocated=sum(services.values()),supplier_capacity=c['supplier']['capacity_system_equivalents'],labor_uplift=uplift,irradiation_slots=irradiation_slots[a],irradiation_total_allocated=sum(irradiation_slots.values()),irradiation_capacity=c['supplier']['irradiation_capacity_shares'])
            if resources['unspent']<-1e-7 or resources['engineering_unallocated']<-1e-7 or resources['power_unallocated']<-1e-7:
                raise ArithmeticError('Shared-resource conservation failure')
            constraints={k:min(b,key=b.get) for k,b in bounds.items()}
            series[a].append(dict(time=round(t+dt,8),output=out,cumulative=copy.deepcopy(totals[a]),stock=copy.deepcopy(s['stock']),exposure_fpy=s['exposure'],analysis_ey=s['analysis'],accepted=s['accepted'],
                                  unmet=dict(compute=max(0,p['compute_demand']-out['compute']),industry=max(0,p['industry_demand']-out['industry'])),constraints=constraints,capacity_bounds=bounds,resources=resources,pipelines=pipeline_state))
    summary={}
    for a in actors:
        milestones={k:milestone(series[a],k,c['milestones'][k]['threshold'],c['milestones'][k]['sustain_years'],dt) for k in PATHWAYS}
        resources_to_milestone={}
        for k,m in milestones.items():
            selected=[row for row in series[a][1:] if m['confirmed_year'] is not None and row['time']<=m['confirmed_year']]
            resources_to_milestone[k]=None if m['confirmed_year'] is None else dict(
                pathway_investment_and_service_million_2026_usd=sum(row['resources']['capital_spent'][k]+(row['resources']['service_spent'] if k=='compute' else 0) for row in selected),
                pathway_engineer_years=sum(row['resources']['engineering_used'][k] for row in selected),
                pathway_operating_MWh=sum(row['resources']['power_used'][k]*dt*365.25*24 for row in selected),
                confirmation_year=m['confirmed_year'])
        summary[a]=dict(final_output=series[a][-1]['output'],cumulative=totals[a],milestones=milestones,resources_to_milestone=resources_to_milestone,spend_million_usd=spend[a],exposure_fpy=state[a]['exposure'],retired=retired[a])
    first,second=actors[:2]
    differences={}
    for k in PATHWAYS:
        ma=summary[first]['milestones'][k];mb=summary[second]['milestones'][k]
        differences[k]=dict(first_actor=first,second_actor=second,final_output_difference=summary[first]['final_output'][k]-summary[second]['final_output'][k],
                            cumulative_difference=totals[first][k]-totals[second][k],lead_years=None if ma['status']!='reached' or mb['status']!='reached' else mb['start_year']-ma['start_year'],
                            timing_status='comparable' if ma['status']==mb['status']=='reached' else 'censored',
                            cumulative_unit={'compute':'billion output tokens','industry':'useful cell-hours','science':'full-power years of exposure'}[k])
    return dict(schema_version=SCHEMA,model_version=VERSION,data_version=x['data_version'],input_hash=digest(x),run_id='run-'+digest(x)[:16],status='succeeded',
                inputs=x,series=series,summary=summary,differences=differences,
                closure='conditional-extension',uncertainty='Scenario grid; no statistical interval, probability or national ranking',
                unresolved=['National totals and country comparative calibration','Scientific specimen/spectrum admissibility and legal acceptance','Wages, prices, rents, taxes, welfare and coercive power','Endogenous frontier R&D and successor training'],
                units=dict(compute='output tokens/s · fixed MLPerf Llama2-70b Server task',industry='useful cell-hours/year · sheet-metal handling',science='accepted materials specimen campaigns'))

def safe_simulate(x):
    try: return simulate(x)
    except (ValueError, KeyError, ArithmeticError, TypeError) as exc:
        return dict(schema_version=SCHEMA,model_version=VERSION,status='failed',preset_id=x.get('preset_id'),error=str(exc))

def reproduce(record):
    if record.get('status')!='succeeded': raise ValueError('Cannot reproduce failed/empty run')
    out=simulate(record['inputs'])
    if canonical(out)!=canonical(record): raise ValueError('Saved output does not reproduce')
    return out
