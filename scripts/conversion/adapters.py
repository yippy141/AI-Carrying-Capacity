"""Independent factual-data adapter; no upstream source code is reused."""
from datetime import date
import hashlib
import json
import re
from pathlib import Path
from scripts.conversion.engine import validate_trajectory

METR_SHA='aae31902b0519a4da73e16643915e5e8aca13cd3315c3aac893ce3d6dfe92ad9'
MODELS=['claude_3_5_sonnet_20240620_inspect','claude_3_5_sonnet_20241022_inspect','claude_3_7_sonnet_inspect','gpt_5_2025_08_07_inspect']

def import_metr(path):
    # Narrow parser for this exact hash-pinned YAML layout, not a general YAML reader.
    raw=Path(path).read_bytes()
    if hashlib.sha256(raw).hexdigest()!=METR_SHA: raise ValueError('METR source changed; versioned review required')
    text=raw.decode()
    d={'benchmark_name':re.search(r'^benchmark_name: (.+)$',text,re.M)[1], 'long_tasks_version':re.search(r'^long_tasks_version: (.+)$',text,re.M)[1], 'results':{}}
    for key in MODELS:
        block=re.search(r'^  '+re.escape(key)+r':\n(.*?)(?=^  \w|\Z)',text,re.M|re.S)[1]
        p50=re.search(r'^      p50_horizon_length:\n((?:        .+\n)+)',block,re.M)[1]
        values={k:float(v) for k,v in re.findall(r'^        (ci_high|ci_low|estimate): (.+)$',p50,re.M)}
        d['results'][key]={'metrics':{'p50_horizon_length':values},'release_date':re.search(r'^    release_date: (.+)$',block,re.M)[1], 'scaffolds':re.findall(r'^    - (.+)$',block,re.M)}
    if d['benchmark_name']!='METR-Horizon-v1.1':raise ValueError('METR dataset version')
    observations=[];points=[]
    for key in MODELS:
        r=d['results'][key];value=r['metrics']['p50_horizon_length'];day=date.fromisoformat(str(r['release_date']))
        year=day.year+(day-date(day.year,1,1)).days/(date(day.year+1,1,1)-date(day.year,1,1)).days
        observations.append(dict(model_id=key,date=day.isoformat(),value=value['estimate'],ci_low=value['ci_low'],ci_high=value['ci_high'],scaffolds=r['scaffolds']))
        points.append(dict(year=year,value=value['estimate']))
    result=dict(id='external-measurement:metr-th11-20260919',source_project='METR',model_version=d['benchmark_name'],source_commit=d['long_tasks_version'],source_commit_role='task-suite version; not model code',
                source_sha256=METR_SHA,source_url='https://metr.org/assets/benchmark_results_1_1.yaml',retrieved_at='2026-09-19',preset=None,anchor_mode=None,namespace='external-measurement',metric='task_horizon_minutes',unit='human-task minutes at 50% success',
                interpolation='none',extrapolation='forbidden',joint_run_id=None,points=points,observations=observations,uncertainty='Fitted historical measurements with marginal bounds; not joint trajectory samples',
                transformation='Select four exact source records; decimal release year for plotting; no extrapolation or productivity mapping',author_adopted=False)
    validate_trajectory(result)
    return result

def roundtrip(record):
    validate_trajectory(record)
    return json.loads(json.dumps(record,allow_nan=False))
