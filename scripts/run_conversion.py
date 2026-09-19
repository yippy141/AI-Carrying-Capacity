#!/usr/bin/env python3
"""Generate/verify/export deterministic private conversion runs. No service/network."""
import argparse
import copy
import hashlib
import json
import sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from scripts.conversion.engine import baseline_input, read_inputs, safe_simulate, reproduce, canonical

def change(x,key,value,actor='cn-project',year=2030):
    x['changes'].append(dict(actor=actor,parameter=key,value=value,from_year=year))

def presets(data):
    base=baseline_input(data);result=[base]
    def add(id,label,mutate,category='parameter'):
        x=copy.deepcopy(base);x['preset_id']=id;x['label']=label;mutate(x);x['category']=category;result.append(x)
    add('integration','China archetype: 60 engineers from 2030',lambda x:change(x,'engineers',60))
    add('investment','China archetype: $36m/year from 2030',lambda x:change(x,'budget',36))
    add('slow-build','China archetype: two-year compute build floor',lambda x:change(x,'compute_delay',2))
    add('lower-transfer','China archetype: 0.5 benchmark deployment factor',lambda x:change(x,'compute_availability',.5))
    add('lower-power','China archetype: 5 MW from 2030',lambda x:change(x,'power',5))
    add('more-power','China archetype: 20 MW from 2030',lambda x:change(x,'power',20))
    add('no-additional-ai','No further AI labor assistance',lambda x:change(x,'task_transfer',0,'all',2026),'control')
    add('no-investment','No additional investment',lambda x:change(x,'budget',0,'all',2026),'control')
    add('equal-actors','Equal opening compute stocks',lambda x:change(x,'opening_compute',16,'cn-project',2026),'control')
    for tr in data['trajectories']['trajectories']:
        if tr['preset']!='intermediate':add(tr['preset'],'Upstream '+tr['preset'],lambda x,tr=tr:x.update(trajectory=copy.deepcopy(tr)),'upstream')
    for allocation in ('industrial-priority','science-priority','responsive'):
        add(allocation,'China archetype: '+allocation+' allocation from 2030',lambda x,allocation=allocation:x['policy'].update(allocation=allocation,allocation_actor='cn-project'),'policy')
    def shock(x,substitute=False):
        x['policy']['shock']=dict(actor='cn-project',start=2030,end=2033,hardware_fraction=.2,power_fraction=.6)
        if substitute:x['policy']['structure']='service-substitution'
    add('disruption','China archetype: specified 2030–2033 disruption',shock,'policy')
    add('substitution','Same disruption + delayed foreign service',lambda x:shock(x,True),'structure')
    add('rolling-tests','Rolling examination alongside exposure',lambda x:x['policy'].update(rolling_acceptance=True),'structure')
    add('second-source','Two prospective irradiation service shares',lambda x:x['contract']['supplier'].update(irradiation_capacity_shares=2),'structure')
    add('shorter-science-build','China archetype: two-year science commissioning floor',lambda x:change(x,'science_delay',2,'cn-project',2026))
    for budget in (12,24,36):
        for engineers in (20,40,60):
            def pair(x,b=budget,e=engineers):change(x,'budget',b);change(x,'engineers',e)
            add(f'grid-b{budget}-e{engineers}',f'China: ${budget}m/year · {engineers} engineers',pair,'pairwise')
    return result

def resilience(reference,run):
    shock=run['inputs']['policy']['shock']
    if not shock:return None
    actor=shock['actor'];dt=run['inputs']['contract']['dt'];rows=run['series'][actor];base=reference['series'][actor];result={}
    for k in ('compute','industry'):
        window=[i for i,r in enumerate(rows) if shock['start']<r['time']<=shock['end']]
        denom=sum(base[i]['output'][k] for i in window)
        retained=sum(rows[i]['output'][k] for i in window)/denom if denom else None
        first=None;held=0;confirmed=None
        for i,r in enumerate(rows):
            if r['time']<=shock['end']:continue
            if r['output'][k]>=.95*base[i]['output'][k] and base[i]['output'][k]>0:
                if first is None:first=r['time']-dt
                held+=dt
                if held>=1:confirmed=r['time'];break
            else:first=None;held=0
        result[k]=dict(service_retained_fraction=retained,recovery_start_year=first if confirmed else None,recovery_confirmed_year=confirmed,recovery_definition='At least 95% of reference service for one year after the disruption ends',reference_run_id=reference['run_id'],window=[shock['start'],shock['end']])
    return result

def generate(check=False):
    data=read_inputs(ROOT);runs=[safe_simulate(x) for x in presets(data)]
    impl=hashlib.sha256((ROOT/'scripts/conversion/engine.py').read_bytes()).hexdigest()
    cat=dict(schema_version='conversion-catalog-1',model_version='conversion-1.0.0',implementation_sha256=impl,data_version=data['parameters']['version'],status='private-provisional',author_adopted=False,
             parameters=data['parameters'],sources=data['sources'],contract=data['contract'],trajectories=data['trajectories'],
             imported_measurement=json.loads((ROOT/'research/strategic-futures/conversion-v1/metr-import.json').read_text()),runs=[])
    outputs={}
    for run in runs:
        pid=run['inputs']['preset_id'] if run['status']=='succeeded' else run['preset_id']
        outputs[f'{pid}.json']=run
        cat['runs'].append(dict(preset_id=pid,status=run['status'],**({k:run[k] for k in ('summary','differences','run_id','input_hash')} if run['status']=='succeeded' else {'error':run['error']}),
                               label=run.get('inputs',{}).get('label',pid),category=run.get('inputs',{}).get('category','baseline'),resilience=resilience(runs[0],run) if run['status']=='succeeded' else None,url=f'/reader/conversion-v1/{pid}.json'))
    outputs['catalog.json']=cat
    dest=ROOT/'public/reader/conversion-v1';dest.mkdir(parents=True,exist_ok=True)
    for name,obj in outputs.items():
        text=json.dumps(obj,separators=(',',':'),ensure_ascii=False,allow_nan=False)+'\n'
        if check:
            if not (dest/name).exists() or (dest/name).read_text()!=text: raise SystemExit(f'Generated drift: {name}')
        else:(dest/name).write_text(text)
    failures=[r for r in runs if r['status']!='succeeded']
    print(f'{len(runs)} runs, {len(failures)} failures, '+('verified' if check else 'written'))
    for r in runs[:7]+[r for r in runs if r.get('inputs',{}).get('preset_id') in ('second-source','rolling-tests','science-priority')]:
        if r['status']=='succeeded': print(r['inputs']['preset_id'],json.dumps({a:{'final':v['final_output'],'milestones':{k:m['start_year'] for k,m in v['milestones'].items()}} for a,v in r['summary'].items()}))
    if failures:raise SystemExit(1)

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--check',action='store_true');p.add_argument('--reproduce');p.add_argument('--input');p.add_argument('--output');p.add_argument('--import-metr');a=p.parse_args()
    if a.import_metr:
        from scripts.conversion.adapters import import_metr
        out=import_metr(a.import_metr);Path(a.output or ROOT/'research/strategic-futures/conversion-v1/metr-import.json').write_text(json.dumps(out,indent=2)+'\n');print('Imported pinned historical METR measurements; no future extrapolation')
    elif a.reproduce:
        out=reproduce(json.loads(Path(a.reproduce).read_text()));print('Exact reproduction:',out['run_id'])
    elif a.input:
        if not a.output:raise SystemExit('--input requires --output')
        out=safe_simulate(json.loads(Path(a.input).read_text()));Path(a.output).write_text(json.dumps(out,indent=2)+'\n');print(out['status']);sys.exit(0 if out['status']=='succeeded' else 1)
    else:generate(a.check)
