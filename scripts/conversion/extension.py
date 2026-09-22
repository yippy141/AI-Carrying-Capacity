"""AI Conversion Model 2: conditional task, asset and access simulation.

The v1 engine and all its fixtures remain immutable. Reuse its canonical hashing
and log-linear trajectory interpolation, not its universal engineering uplift.
All operational tasks, failures, assets and alternative-route work share a ledger.
No country label enters an equation. See docs/CONVERSION_MODEL_V2.md.
"""
from __future__ import annotations
import copy
import math
from scripts.conversion.engine import canonical, digest, horizon

VERSION = 'conversion-2.0.0'
SCHEMA = 'conversion-input-2'
PATHS = ('compute', 'industry', 'science')
SECONDS = 365.25 * 86400
HOURS = 1800.0  # staff work hours/year; scenario, not calendar hours
BOUNDS = {
    'budget': (10., 60., 'million 2026 USD/year'),
    'engineers': (10., 80., 'full-time engineering staff'),
    'power': (1., 30., 'MW delivered locally'),
    'opening_compute': (0., 100., '8-GPU reference systems'),
    'opening_industry': (0., 100., 'qualified handling cells'),
    'capability_odds': (.25, 4., 'task-success odds multiplier after intervention'),
    'transfer': (0., 1., 'future capability-to-task transfer exponent'),
    'review_hours': (.5, 24., 'staff hours/valid candidate'),
    'review_pass': (0., 1., 'conditional receiving acceptance given benchmark-valid candidate'),
    'triage_hours': (.1, 8., 'staff hours/attempt, including failures'),
    'deployment_hours': (.1, 8., 'staff hours/verified change'),
    'tokens_per_attempt': (100000., 100000000., 'reference-equivalent tokens/attempt; provisional mapping'),
    'access': (0., 1., 'eligible cohort with access'),
    'affordability': (0., 1., 'accessible cohort able to afford stated service'),
    'compute_delay': (.5, 4., 'years; physical integration floor'),
    'external_drive_kits': (0., 20., 'qualified auxiliary-drive kits/year'),
    'test_slots': (0., 2., 'dedicated validation rigs; only one serves this campaign'),
}
SCHEDULES = {
    'balanced': ([.1,.55,.15,.2], [.15,.3,.25,.3]),
    'research-first': ([.3,.3,.2,.2], [.35,.15,.25,.25]),
    'infrastructure-first': ([.05,.7,.1,.15], [.05,.5,.25,.2]),
    'deployment-first': ([.05,.35,.15,.45], [.05,.15,.25,.55]),
}
STAGES = ('proposal','replication','performance','qualification','pilot-commissioning','deployed')
STAGE_WORK = (6.,4.,4.,6.,8.)
STAGE_FLOORS = (.5,1.,1.,1.5,2.)
STAGE_CASH = (.8,.6,.8,1.,4.)  # hypothetical pilot, never the Sartell factory

def default_input(legacy, evidence):
    """Only explicit initial values inherit v1; no historical records are edited."""
    params = {r['id']: r['values']['us-project'] for r in legacy['parameters']['records']}
    p = {k: params[k] for k in ('budget','engineers','power','opening_compute','opening_industry','compute_delay')}
    p.update(capability_odds=1., transfer=.25, review_hours=4., review_pass=.9, triage_hours=3.,
             deployment_hours=1., tokens_per_attempt=2000000., access=.8, affordability=.8,
             external_drive_kits=2., test_slots=1.)
    actors=[]
    for key,label in [('a','Portfolio A'),('b','Portfolio B')]:
        actors.append(dict(id=key,label=label,scope_id='reference',parameters=copy.deepcopy(p),
                           anchor_success=.7, schedule='balanced', route_success=False,
                           science_admissible=True, capability_access=1.,route_failure='none'))
    return dict(schema=SCHEMA, model_version=VERSION, data_version='2026-09-22.1',
                status='private-provisional',author_adopted=False,mode='reference',
                start=2026.,end=2040.,dt=.25,intervention_year=2030.,actors=actors,
                trajectory=copy.deepcopy(legacy['trajectories']['trajectories'][1]),
                transfer_family='log-odds', closure='conditional-one-way',
                shared=dict(source_slots=1.,source_ready=2032.,service_capacity=30.,
                            service_access=1.,shock=False,shock_start=2030.,shock_end=2033.,
                            shock_access=.2,substitute=False,adaptation_delay=1.),
                technology=dict(reference_tokens=21605.79, benchmark_availability=.7,
                    asset_cost=[.6,.25,12.],asset_work=[.8,2.,10.],asset_delay=[1.,1.5,4.],
                    retirement=[.12,.04,0.],unit_power=[.012,.025,5.],
                    staff_cost=.12,electricity_cost=.00008,attempt_cost=.00002,
                    required_exposure=3.,analysis_work=12.,analysis_floor=1.,
                    service_price=.18,service_performance=.7,receiver_capacity=20.,
                    service_integration_hours=100.,route_kits=10.,drive_cohort=.25,
                    industrial_acceptance=.98,eligible_teams=1000.,issues_per_team=12.,
                    purchaser_budget=.25,charge_per_issue=.0001,review_lag=.25,release_lag=.25),
                evidence=copy.deepcopy(evidence))

def finite(v):
    return type(v) in (int,float) and math.isfinite(v)

def validate(x):
    keys={'schema','model_version','data_version','status','author_adopted','mode','start','end','dt',
          'intervention_year','actors','trajectory','transfer_family','closure','shared','technology','evidence'}
    if set(x)!=keys: raise ValueError('Unknown or missing run field')
    if x['schema']!=SCHEMA or x['model_version']!=VERSION or x['closure']!='conditional-one-way':
        raise ValueError('Unsupported version/closure; coupled frontier feedback is not implemented')
    if x['status']!='private-provisional' or x['author_adopted'] is not False: raise ValueError('Approval cannot be generated')
    if x['mode'] not in ('reference','evidence-anchored','comparative-futures'): raise ValueError('Unknown scope mode')
    if x['transfer_family'] not in ('log-odds','linear-probability','no-transfer'): raise ValueError('Unknown transfer family')
    for k in ('start','end','dt','intervention_year'):
        if not finite(x[k]): raise ValueError('Nonfinite time')
    if x['start']!=2026 or x['end']!=2040 or x['dt'] not in (.25,.125,.0625) or not 2026<=x['intervention_year']<=2040:
        raise ValueError('Time grid outside bounded support')
    if len(x['actors'])!=2 or len({a['id'] for a in x['actors']})!=2: raise ValueError('Two distinct actors required')
    for a in x['actors']:
        if set(a)!={'id','label','scope_id','parameters','anchor_success','schedule','route_success','science_admissible','capability_access','route_failure'}:
            raise ValueError('Unknown/missing actor field')
        if not isinstance(a['id'],str) or len(a['id'])>64 or not isinstance(a['label'],str) or len(a['label'])>160: raise ValueError('Invalid actor identity')
        if a['scope_id'] not in x['evidence']['scopes']: raise ValueError('Unknown actor scope')
        if a['schedule'] not in SCHEDULES or type(a['route_success'])!=bool or type(a['science_admissible'])!=bool: raise ValueError('Unknown schedule/gate')
        if a['route_failure'] not in ('none','replication','performance','qualification','pilot-commissioning'): raise ValueError('Unknown route failure gate')
        for k in ('anchor_success','capability_access'):
            if not finite(a[k]) or not 0<=a[k]<=1: raise ValueError('Invalid probability/access fraction')
        if set(a['parameters'])!=set(BOUNDS): raise ValueError('Unknown/missing parameter')
        for k,(lo,hi,_) in BOUNDS.items():
            if not finite(a['parameters'][k]) or not lo<=a['parameters'][k]<=hi: raise ValueError('Parameter outside support: '+k)
    s=x['shared']
    if set(s)!={'source_slots','source_ready','service_capacity','service_access','shock','shock_start','shock_end','shock_access','substitute','adaptation_delay'}:
        raise ValueError('Unknown/missing shared-resource field')
    if any(type(s[k])!=bool for k in ('shock','substitute')): raise ValueError('Invalid conditional event')
    for k in set(s)-{'shock','substitute'}:
        if not finite(s[k]) or s[k]<0: raise ValueError('Invalid shared resource')
    if s['source_slots']>4 or s['service_capacity']>200 or s['service_access']>1 or s['shock_access']>1 or not 2026<=s['source_ready']<=2050 or not 2026<=s['shock_start']<s['shock_end']<=2040 or s['adaptation_delay']>5:
        raise ValueError('Shared resources outside support')
    technology_keys={'reference_tokens','benchmark_availability','asset_cost','asset_work','asset_delay','retirement','unit_power','staff_cost','electricity_cost','attempt_cost','required_exposure','analysis_work','analysis_floor','service_price','service_performance','receiver_capacity','service_integration_hours','route_kits','drive_cohort','industrial_acceptance','eligible_teams','issues_per_team','purchaser_budget','charge_per_issue','review_lag','release_lag'}
    if set(x['technology'])!=technology_keys: raise ValueError('Technology fields do not match version')
    for k,v in x['technology'].items():
        values=v if isinstance(v,list) else [v]
        if isinstance(v,list) and len(v)!=3: raise ValueError('Three technical pathways required')
        if any(not finite(n) or n<0 or (k!='retirement' and n==0) for n in values): raise ValueError('Invalid technology value: '+k)
    for k in ('benchmark_availability','service_performance','drive_cohort','industrial_acceptance'):
        if x['technology'][k]>1: raise ValueError('Fraction above one: '+k)
    for k in ('review_lag','release_lag'):
        lag=x['technology'][k]
        if lag<x['dt'] or abs(lag/x['dt']-round(lag/x['dt']))>1e-8: raise ValueError('Task lags must be positive grid-aligned durations, independent of dt')
    # Upper bounds prevent unbounded local requests; zeros cannot hide absent equations.
    if any(v>1e8 for v in x['technology'].values() if finite(v)): raise ValueError('Technology value outside support')
    from scripts.conversion.engine import validate_trajectory
    validate_trajectory(x['trajectory'],x['start'],x['end'])
    if x['trajectory']['namespace'] not in ('scenario','synthetic'): raise ValueError('Only separately identified conditional future trajectories supported in v2')
    if len(canonical(x))>180000: raise ValueError('Input too large')

def capability(x,a,t):
    """Task-specific transfer; odds family preserves probabilities, not causality."""
    p=a['anchor_success'];v=a['parameters'];base=horizon(x['trajectory'],x['start'])
    growth=horizon(x['trajectory'],t)/base
    multiplier=v['capability_odds'] if t>=x['intervention_year'] else 1.
    if x['mode']=='evidence-anchored' or x['transfer_family']=='no-transfer': growth=1.
    f=x['transfer_family']
    factor=multiplier*growth**v['transfer']
    if f=='linear-probability': success=min(1.,p*factor)
    else: success=p*factor/(1-p+p*factor) if p<1 else 1.
    return success,a['capability_access'],horizon(x['trajectory'],t)

def shares(a,t,start):
    # Named schedules describe the first five years, then revert to balanced.
    return SCHEDULES[a['schedule'] if t<start+5 else 'balanced']

def normalize_numbers(value):
    """JSON has one number type; 1 and 1.0 must have the same input identity.

    Preserve nonintegral IEEE-754 values. This is v2 only; v1 hashes are frozen.
    """
    if isinstance(value,dict):return {k:normalize_numbers(v) for k,v in value.items()}
    if isinstance(value,list):return [normalize_numbers(v) for v in value]
    if type(value)==float and math.isfinite(value) and value.is_integer():return int(value)
    return value

def simulate(raw):
    x=normalize_numbers(copy.deepcopy(raw));validate(x)
    dt=x['dt'];tech=x['technology'];shared=x['shared'];actors=x['actors']
    state={};series={a['id']:[] for a in actors}
    for a in actors:
        p=a['parameters'];state[a['id']]=dict(stock=[p['opening_compute'],p['opening_industry'],0.],
            pipeline=[[],[],[]],valid_queue=0.,verified_queue=0.,valid_eligible=0.,verified_eligible=0.,valid_pending=[],verified_pending=[],exposure=0.,analysis=0.,
            exposure_complete=None,analysis_start=None,accepted=None,route_stage=0,
            route_work=0.,route_cash=0.,route_enter=x['start'],route_test_time=0.,route_failed=False,route_events=[],
            cumulative=dict(attempts=0.,valid=0.,verified=0.,deployed=0.,served=0.,tokens=0.,industry=0.,
                            operating_cost=0.,capital_cost=0.,staff_cost=0.,route_cost=0.,service_cost=0.))
    for step in range(round((x['end']-x['start'])/dt)):
        t=x['start']+step*dt
        requests={a['id']:min(1.,state[a['id']]['stock'][2]) if t>=shared['source_ready'] and state[a['id']]['exposure']<tech['required_exposure']-1e-9 else 0. for a in actors}
        slot_scale=min(1.,shared['source_slots']/sum(requests.values())) if sum(requests.values()) else 1.
        service_requests={a['id']:0. for a in actors}
        # Both actors are eligible; the event affects access to this common external provider.
        if shared['shock'] and shared['substitute'] and shared['shock_start']+shared['adaptation_delay']<=t<shared['shock_end']:
            for a in actors:
                money,staff=shares(a,t,x['start']);p=a['parameters']
                discretionary=max(0.,p['budget']-p['engineers']*tech['staff_cost'])
                receiving=min(p['engineers'],p['budget']/tech['staff_cost'])*staff[1]*HOURS/tech['service_integration_hours']
                service_requests[a['id']]=min(tech['receiver_capacity'],receiving,discretionary*money[1]*.45*.3/tech['service_price'])
        service_scale=min(1.,shared['service_capacity']*shared['service_access']/sum(service_requests.values())) if sum(service_requests.values()) else 1.
        for a in actors:
            ident=a['id'];s=state[ident];p=a['parameters'];money,staff=shares(a,t,x['start'])
            cap,access,task_horizon=capability(x,a,t)
            shock=shared['shock'] and shared['shock_start']<=t<shared['shock_end']
            external_access=shared['shock_access'] if shock else 1.
            salary=min(p['budget'],p['engineers']*tech['staff_cost'])*dt
            funded_staff=min(p['engineers'],p['budget']/tech['staff_cost'])
            cash=[(p['budget']*dt-salary)*v for v in money]
            labor=[funded_staff*dt*v for v in staff]
            used_labor=[0.,0.,0.,0.];cash_used=[0.,0.,0.,0.]
            # Operation uses opening assets, exact average retirement over the step.
            mean=[];retired=[]
            for j in range(3):
                rate=tech['retirement'][j];survival=math.exp(-rate*dt)
                mean.append(s['stock'][j]*(1-survival)/(rate*dt) if rate else s['stock'][j])
                retired.append(s['stock'][j]*(1-survival));s['stock'][j]*=survival
            power_shares=(.25,.15,.6)
            route_testing=s['route_stage'] in (1,2,3) and not s['route_failed']
            lab_power=min(p['power']*.05,.05*min(1.,p['test_slots'])) if route_testing else 0.
            power_bounds=[(p['power']-lab_power)*power_shares[j]/tech['unit_power'][j] for j in range(3)]
            slots=requests[ident]*slot_scale
            physical=[min(mean[0],power_bounds[0]),min(mean[1],power_bounds[1],300000./3200.),min(mean[2],power_bounds[2],slots,1.)]
            energy_cost=(lab_power+sum(physical[j]*tech['unit_power'][j] for j in range(3)))*dt*8766*tech['electricity_cost']
            energy_scale=min(1.,cash[3]*.65/energy_cost) if energy_cost else 1.
            physical=[v*energy_scale for v in physical]
            lab_power*=energy_scale
            energy_cost*=energy_scale;cash_used[3]+=energy_cost
            owned_tokens=physical[0]*tech['reference_tokens']*tech['benchmark_availability']
            # Purchased service consumes expansion cash and real receiving integration labor.
            service=service_requests[ident]*service_scale
            service=min(service,labor[1]*HOURS/tech['service_integration_hours']/dt)
            service_cost=service*tech['service_price']*dt
            used_labor[1]+=service*dt*tech['service_integration_hours']/HOURS
            cash_used[1]+=service_cost
            external_tokens=service*tech['reference_tokens']*tech['benchmark_availability']*tech['service_performance']
            tokens=owned_tokens+external_tokens
            industry=physical[1]*3200.*tech['industrial_acceptance']
            # All attempts, failures included, pay tokens, triage staff and consumables.
            demand=tech['eligible_teams']*tech['issues_per_team']
            attempt_bounds=dict(demand=demand*dt,
                compute=tokens*SECONDS*dt*.2*access/p['tokens_per_attempt'],
                triage=labor[3]*HOURS*.35/p['triage_hours'],
                operation_cash=max(0.,cash[3]-cash_used[3])/tech['attempt_cost'])
            attempts=min(attempt_bounds.values())
            valid=attempts*cap
            used_labor[3]+=attempts*p['triage_hours']/HOURS
            cash_used[3]+=attempts*tech['attempt_cost']
            # Fixed-duration transport/release lags; numerical refinement cannot
            # silently shorten either stage. Batches represent interval flows.
            for queue in ('valid','verified'):
                mature=[q for q in s[queue+'_pending'] if q['ready']<=t+1e-9]
                s[queue+'_eligible']+=sum(q['amount'] for q in mature)
                s[queue+'_pending']=[q for q in s[queue+'_pending'] if q['ready']>t+1e-9]
            review_capacity=labor[2]*HOURS*.45/p['review_hours']
            review_binding=s['valid_eligible']>review_capacity+1e-8
            reviewed=min(s['valid_eligible'],review_capacity)
            verify=reviewed*p['review_pass']
            deploy=min(s['verified_eligible'],max(0.,labor[3]-used_labor[3])*HOURS/p['deployment_hours'],demand*dt)
            used_labor[2]+=reviewed*p['review_hours']/HOURS
            used_labor[3]+=deploy*p['deployment_hours']/HOURS
            s['valid_queue']+=valid-reviewed;s['verified_queue']+=verify-deploy
            s['valid_eligible']-=reviewed;s['verified_eligible']-=deploy
            s['valid_pending'].append(dict(amount=valid,ready=t+tech['review_lag']))
            s['verified_pending'].append(dict(amount=verify,ready=t+tech['release_lag']))
            # affordability is conditional on access, not an independent population fraction.
            served=min(deploy/tech['issues_per_team']/dt,tech['eligible_teams']*p['access']*p['affordability'],
                       tech['purchaser_budget']/tech['charge_per_issue']/tech['issues_per_team'])
            # Route proposal is AI-assisted; independent downstream physical floors remain.
            stage=s['route_stage'];route_before=STAGES[stage]
            if stage<5 and not s['route_failed']:
                ri=0 if stage==0 else 1 if stage==4 else 2
                route_labor=max(0.,labor[ri]-used_labor[ri])*(1. if stage==0 else .3)
                productivity=1.+max(0.,cap-a['anchor_success']) if stage==0 else 1.
                if stage in (1,2,3):
                    route_labor*=min(1.,p['test_slots'])*energy_scale
                    s['route_test_time']+=min(1.,p['test_slots'])*energy_scale*dt
                # Proposal/design research has its own 5% compute reservation; unused
                # inference is not double-spent by software operations (20% reserved).
                research_tokens_per_ey=1e10
                if stage==0:route_labor=min(route_labor,tokens*SECONDS*dt*.05*access/research_tokens_per_ey)
                work=min(route_labor,max(0.,STAGE_WORK[stage]-s['route_work'])/productivity)
                s['route_work']+=work*productivity;used_labor[ri]+=work
                payment=min(max(0.,cash[ri]-cash_used[ri]),max(0.,STAGE_CASH[stage]-s['route_cash']))
                s['route_cash']+=payment;cash_used[ri]+=payment;s['cumulative']['route_cost']+=payment
                elapsed=s['route_test_time'] if stage in (1,2,3) else t+dt-s['route_enter']
                if s['route_work']>=STAGE_WORK[stage]-1e-9 and s['route_cash']>=STAGE_CASH[stage]-1e-9 and elapsed>=STAGE_FLOORS[stage]-1e-9:
                    if stage==0 and not a['route_success'] or a['route_failure']==STAGES[stage]:s['route_failed']=True
                    else:
                        s['route_stage']+=1;s['route_work']=0.;s['route_cash']=0.;s['route_test_time']=0.;s['route_enter']=t+dt
                    s['route_events'].append(dict(stage=STAGES[stage],completed=t+dt,conditional_success=not s['route_failed']))
            # Exposure is a time share for one indivisible specimen, capped at 1 FPY/calendar year.
            exposure_before=s['exposure']
            gain=min(max(0.,tech['required_exposure']-s['exposure']),physical[2]*.7*dt)
            s['exposure']+=gain
            if s['exposure_complete'] is None and s['exposure']>=tech['required_exposure']-1e-9:s['exposure_complete']=t+dt
            if s['exposure_complete'] is not None and s['exposure_complete']<=t+1e-9 and s['accepted'] is None:
                if s['analysis_start'] is None:s['analysis_start']=t
                work=min(max(0.,labor[2]-used_labor[2])*.45,max(0.,tech['analysis_work']-s['analysis']))
                s['analysis']+=work;used_labor[2]+=work
                if s['analysis']>=tech['analysis_work']-1e-9 and t+dt>=s['exposure_complete']+tech['analysis_floor']-1e-9 and a['science_admissible']:s['accepted']=t+dt
            # Capacity expansion/qualification compete with route work and software review.
            orders=[];commissioned=[];capital=[0.,0.,0.]
            available=max(0.,cash[1]-cash_used[1]);expansion_mix=(.45,.3,.25)
            new_route_kits=tech['route_kits'] if route_before=='deployed' else 0.
            drive_kits=(p['external_drive_kits']*external_access+new_route_kits)*dt
            for j in range(3):
                units=available*expansion_mix[j]/tech['asset_cost'][j]
                if j==0:units*=.2+.8*external_access
                if j==1:units=min(units,drive_kits/tech['drive_cohort'])
                if j==2:units=min(units,max(0.,1.-s['stock'][j]-sum(q['units'] for q in s['pipeline'][j])))
                capital[j]=units*tech['asset_cost'][j];cash_used[1]+=capital[j];orders.append(units)
                delay=p['compute_delay'] if j==0 else tech['asset_delay'][j]
                if units>1e-12:s['pipeline'][j].append(dict(units=units,work=units*tech['asset_work'][j],ready=t+delay))
            integrate=max(0.,labor[1]-used_labor[1])+max(0.,labor[2]-used_labor[2])
            integration_used=0.
            for j in range(3):
                allowance=integrate*expansion_mix[j];done=0.;pending=[]
                for q in s['pipeline'][j]:
                    work=min(allowance,q['work']);q['work']-=work;allowance-=work;integration_used+=work
                    if q['work']<1e-9 and t+dt>=q['ready']-1e-9:done+=q['units']
                    else:pending.append(q)
                s['pipeline'][j]=pending;s['stock'][j]+=done;commissioned.append(done)
            left=max(0.,labor[1]-used_labor[1]);take=min(left,integration_used);used_labor[1]+=take;used_labor[2]+=integration_used-take
            totals=s['cumulative']
            for k,v in dict(attempts=attempts,valid=valid,verified=verify,deployed=deploy,served=served*dt,
                           tokens=tokens*SECONDS*dt/1e9,industry=industry*dt,operating_cost=cash_used[3],
                           capital_cost=sum(capital),staff_cost=salary,service_cost=service_cost).items():totals[k]+=v
            science_phase=('accepted-conditionally' if s['accepted'] else 'examination' if s['exposure_complete'] else
                           'exposure' if gain>0 else 'waiting-for-source' if s['stock'][2]>0 else 'commissioning')
            if s['exposure_complete'] and s['analysis']>=tech['analysis_work']-1e-9 and not a['science_admissible']:science_phase='admissibility-unverified'
            ledger=dict(budget=p['budget']*dt,staff_cost=salary,cash_allocated=cash,cash_used=cash_used,
                cash_unspent=p['budget']*dt-salary-sum(cash_used),staff_allocated=labor,staff_used=used_labor,
                staff_unspent=funded_staff*dt-sum(used_labor),power=p['power'],power_used=[physical[j]*tech['unit_power'][j] for j in range(3)]+[lab_power],
                energy_mwh=(lab_power+sum(physical[j]*tech['unit_power'][j] for j in range(3)))*dt*8766,
                attempt_reference_tokens=attempts*p['tokens_per_attempt'],compute_allocated_fraction=.2,
                research_reference_tokens=(used_labor[0]*1e10 if stage==0 else 0.),
                purchaser_payment=served*tech['issues_per_team']*dt*tech['charge_per_issue'],
                failed_attempts=attempts-valid,service_systems=service,source_slots=slots,source_total=sum(requests.values())*slot_scale,
                service_total=sum(service_requests.values())*service_scale,drive_kits_used=orders[1]*tech['drive_cohort'],drive_kits_available=drive_kits,
                capital=capital,commissioned=commissioned,retired=retired)
            if ledger['cash_unspent']< -1e-7 or ledger['staff_unspent']< -1e-7 or sum(ledger['power_used'])>p['power']+1e-7 or any(u>v+1e-7 for u,v in zip(used_labor,labor)) or any(u>v+1e-7 for u,v in zip(cash_used,cash)):
                raise ArithmeticError('Shared-resource conservation failed')
            series[ident].append(dict(time=t+dt,capability=cap,capability_access=access,horizon=task_horizon,
                output=dict(compute=tokens,industry=industry,science=1. if s['accepted'] else 0.,software=deploy/dt,access=served),
                tasks=dict(attempts=attempts,valid=valid,reviewed=reviewed,review_rejected=reviewed-verify,verified=verify,deployed=deploy,valid_queue=s['valid_queue'],verified_queue=s['verified_queue']),
                cumulative=copy.deepcopy(totals),stock=copy.deepcopy(s['stock']),ledger=ledger,
                constraints=dict(tasks=min(attempt_bounds,key=attempt_bounds.get),review='binding' if review_binding else 'nonbinding',
                    compute='operating-cash' if energy_scale<1 else 'power' if power_bounds[0]<mean[0] else 'installed',
                    industry='operating-cash' if energy_scale<1 else 'power' if power_bounds[1]<mean[1] else 'installed',
                    drive_supply='binding' if orders[1]*tech['drive_cohort']>=drive_kits-1e-8 else 'nonbinding'),
                science=dict(phase=science_phase,exposure=s['exposure'],exposure_gain=s['exposure']-exposure_before,analysis=s['analysis'],
                    exposure_complete=s['exposure_complete'],accepted=s['accepted']),
                route=dict(stage=STAGES[s['route_stage']],failed=s['route_failed'],work=s['route_work'],events=copy.deepcopy(s['route_events'])),
                external=dict(owned_tokens=owned_tokens,purchased_tokens=external_tokens,hardware_access=external_access)))
    summary={}
    for a in actors:
        ident=a['id'];s=state[ident];rows=series[ident]
        summary[ident]=dict(final=rows[-1]['output'],cumulative=s['cumulative'],
            science_acceptance=dict(status='reached' if s['accepted'] else 'right-censored',year=s['accepted']),
            software_1000_year=next((r['time']-dt for r in rows if r['output']['software']>=1000.),None),
            route_stage=STAGES[s['route_stage']],route_events=s['route_events'],
            unreviewed=s['valid_queue'],undeployed=s['verified_queue'])
    return dict(schema='conversion-run-2',model_version=VERSION,input_hash=digest(x),run_id='v2-'+digest(x)[:16],
        status='succeeded',inputs=x,series=series,summary=summary,
        units=dict(compute='reference-workload output tokens/s',industry='accepted-equivalent handling cell-hours/year',
                   science='conditionally accepted specimen campaigns',software='expected deployed issue fixes/year',access='teams with annual issue quota served'),
        activation=dict(frontier_feedback='not implemented; conditional one-way input',household_welfare='not estimated',
                        national_aggregation='not identified; country-linked selected cases',
                        future_transfer='inactive' if x['transfer_family']=='no-transfer' else 'active; provisional',
                        alternative_route='conditional success' if any(a['route_success'] for a in actors) else 'no successful candidate stipulated'))

def reproduce(record):
    if record.get('status')!='succeeded': raise ValueError('Cannot reproduce a failed run')
    out=simulate(record['inputs'])
    if canonical(out)!=canonical(record): raise ValueError('Saved run differs from exact reproduction')
    return out

def experiment(x):
    rows=[]
    for capability_changed,conversion_changed in ((False,False),(True,False),(False,True),(True,True)):
        inp=copy.deepcopy(x)
        inp['intervention_year']=inp['start']  # identical exposure window in all four conditions
        for a in inp['actors']:
            if capability_changed:a['parameters']['capability_odds']=min(4.,a['parameters']['capability_odds']*2.)
            if conversion_changed:
                a['parameters']['review_hours']=max(.5,a['parameters']['review_hours']/2.)
                a['parameters']['triage_hours']=max(.1,a['parameters']['triage_hours']/2.)
        out=simulate(inp)
        rows.append(dict(capability_changed=capability_changed,conversion_changed=conversion_changed,
                         input_hash=out['input_hash'],result={a['id']:out['summary'][a['id']]['cumulative']['deployed'] for a in inp['actors']}))
    return rows

def diagnostics(x):
    grid=[]
    for odds in (.5,1.,2.,4.):
        for review in (2.,4.,8.):
            inp=copy.deepcopy(x)
            inp['actors'][0]['parameters'].update(capability_odds=odds,review_hours=review)
            out=simulate(inp);ident=inp['actors'][0]['id']
            grid.append(dict(odds=odds,review=review,outcome=out['summary'][ident]['cumulative']['deployed'],input_hash=out['input_hash']))
    return dict(experiment=experiment(x),response_grid=grid)
