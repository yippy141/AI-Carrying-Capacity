#!/usr/bin/env python3
"""Bounded local runner/generator. stdin is JSON only; never executable code."""
import argparse
import copy
import hashlib
import json
import sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from scripts.conversion.engine import canonical, read_inputs
from scripts.conversion.extension import default_input,simulate,reproduce,experiment,diagnostics,BOUNDS,VERSION

def baseline():
    return default_input(read_inputs(ROOT),json.loads((ROOT/'research/strategic-futures/conversion-v2/evidence.json').read_text()))

def cases(base):
    result={'reference':copy.deepcopy(base)}
    for mode in ('evidence-anchored','comparative-futures'):
        x=copy.deepcopy(base);x['mode']=mode
        observation_ids=('20260217_mini-v2.0.0_gpt-5-2-high','20260217_mini-v2.0.0_deepseek-3-2-high')
        for a,scope,name,oid in zip(x['actors'],('us-linked','china-linked'),('OpenAI-linked case','DeepSeek-linked case'),observation_ids):
            observation=next(o for o in base['evidence']['observations'] if o['id']==oid)
            a.update(scope_id=scope,label=name,anchor_success=observation['resolved']/observation['attempts'])
        result[mode]=x
    for id,mutate in (
        ('capability-only',lambda x:[a['parameters'].update(capability_odds=2.) for a in x['actors']]),
        ('conversion-only',lambda x:[a['parameters'].update(review_hours=2.,triage_hours=1.5) for a in x['actors']]),
        ('combined',lambda x:[a['parameters'].update(capability_odds=2.,review_hours=2.,triage_hours=1.5) for a in x['actors']]),
        ('conditional-route',lambda x:[a.update(route_success=True) for a in x['actors']]),
        ('qualification-failure',lambda x:[a.update(route_success=True,route_failure='qualification') for a in x['actors']]),
        ('no-test-rig',lambda x:[(a.update(route_success=True),a['parameters'].update(test_slots=0.)) for a in x['actors']]),
        ('two-sources',lambda x:x['shared'].update(source_slots=2.)),
        ('no-transfer',lambda x:x.update(transfer_family='no-transfer')),
        ('linear-transfer',lambda x:x.update(transfer_family='linear-probability')),
        ('adverse-review',lambda x:[a['parameters'].update(review_hours=8.,triage_hours=4.) for a in x['actors']]),
        ('access-interruption',lambda x:x['shared'].update(shock=True)),
        ('service-substitution',lambda x:x['shared'].update(shock=True,substitute=True)),
        ('unverified-admissibility',lambda x:[a.update(science_admissible=False) for a in x['actors']]),
    ):
        x=copy.deepcopy(base);mutate(x)
        if id in ('capability-only','conversion-only','combined'):x['intervention_year']=x['start']
        result[id]=x
    x=copy.deepcopy(base);x['shared'].update(source_slots=2.)
    x['actors'][0]['parameters'].update(budget=60.,engineers=80.,power=20.)
    result['science-resourced']=x
    for name in ('research-first','infrastructure-first','deployment-first'):
        x=copy.deepcopy(base)
        for a in x['actors']:a.update(schedule=name,route_success=True)
        result[name]=x
    return result

def generate(check):
    base=baseline();inputs=cases(base);outputs={name:simulate(x) for name,x in inputs.items()}
    grid=diagnostics(base)['response_grid']
    convergence=[]
    for dt in (.25,.125,.0625):
        x=copy.deepcopy(base);x['dt']=dt;r=simulate(x)
        convergence.append(dict(dt=dt,summary=r['summary']))
    catalog=dict(version=VERSION,as_of='2026-09-22',status='private-provisional',author_adopted=False,
        engine_sha256=hashlib.sha256((ROOT/'scripts/conversion/extension.py').read_bytes()).hexdigest(),
        inherited_engine_sha256=hashlib.sha256((ROOT/'scripts/conversion/engine.py').read_bytes()).hexdigest(),
        trajectories=read_inputs(ROOT)['trajectories']['trajectories'],
        controls={k:dict(min=v[0],max=v[1],unit=v[2]) for k,v in BOUNDS.items()},
        runs=[dict(id=name,run_id=r['run_id'],input_hash=r['input_hash'],summary=r['summary']) for name,r in outputs.items()],
        experiment=experiment(base),response_grid=grid,convergence=convergence,
        baseline=outputs['reference'],evidence=base['evidence'])
    dest=ROOT/'public/reader/conversion-v2'
    if not check:dest.mkdir(parents=True,exist_ok=True)
    for name,obj in {**outputs,'catalog':catalog}.items():
        text=json.dumps(obj,ensure_ascii=False,separators=(',',':'),allow_nan=False)+'\n'
        path=dest/f'{name}.json'
        if check:
            if not path.exists() or path.read_text()!=text:raise ValueError('Generated drift: '+name)
        else:path.write_text(text)
    print(json.dumps(dict(runs=len(outputs),grid=len(grid),checked=check,baseline=outputs['reference']['summary'],experiment=catalog['experiment'])))

def main():
    p=argparse.ArgumentParser();p.add_argument('--check',action='store_true');p.add_argument('--stdin',action='store_true');p.add_argument('--reproduce');p.add_argument('--input');p.add_argument('--output');args=p.parse_args()
    if args.stdin:
        raw=sys.stdin.read(180001)
        if len(raw)>180000:raise ValueError('Input too large')
        value=json.loads(raw)
        if 'action' in value:
            if set(value)!={'action','inputs'} or value['action'] not in ('run','compare'):raise ValueError('Unknown request')
            print(canonical(diagnostics(value['inputs']) if value['action']=='compare' else simulate(value['inputs'])))
        else:print(canonical(simulate(value)))
    elif args.reproduce:
        r=reproduce(json.loads(Path(args.reproduce).read_text()));print('Exact reproduction: '+r['run_id'])
    elif args.input:
        if not args.output:raise ValueError('--output required')
        r=simulate(json.loads(Path(args.input).read_text()));Path(args.output).write_text(json.dumps(r,indent=2)+'\n')
    else:generate(args.check)

if __name__=='__main__':
    try:main()
    except (ValueError,KeyError,TypeError,ArithmeticError) as e:
        print(json.dumps(dict(status='failed',error=str(e))),file=sys.stderr);sys.exit(1)
