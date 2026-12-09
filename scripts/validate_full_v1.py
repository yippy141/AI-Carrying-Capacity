#!/usr/bin/env python3
"""Check preserved corpus bytes and structural links without promoting records."""
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'research/strategic-futures/full-v1/v1'


def validate():
    inventory = json.loads((DATA / 'corpus-inventory.json').read_text())
    for item in inventory['files']:
        path = ROOT / item['path']
        if not path.is_file() or hashlib.sha256(path.read_bytes()).hexdigest() != item['sha256']:
            raise ValueError(f"Historical corpus changed: {item['path']}")
    graph = json.loads((DATA / 'reasoning.json').read_text())
    premises = {p['id'] for p in graph['premises']}
    groups = json.loads((DATA / 'control-groups.json').read_text())
    for group, ids in groups['groups'].items():
        if not set(ids) <= premises:
            raise ValueError(f'Unknown control in group {group}')
    if groups['groups']['shock'] != ['shock_active']:
        raise ValueError('Shock must remain independent')
    lineage = json.loads((DATA / 'lineage.json').read_text())
    if len(lineage['acceptedEdges']) != 8:
        raise ValueError('Accepted edge crosswalk changed')
    if {s['anchorId'] for s in lineage['externalScenarioCrosswalk']} != {'ai2027', 'ai2040_plan_a', 'ai_normal_technology', 'finf_baseline'}:
        raise ValueError('Historical anchors changed')
    if any(s['reviewStatus'] != 'staged' or s['humanReview'] != 'not_recorded'
           for name in ['sources', 'observations', 'cases']
           for s in json.loads((DATA / f'{name}.json').read_text())):
        raise ValueError('Batch A does not authorize review promotion')
    print('Full-V1 corpus preservation, control groups and historical crosswalk checks passed.')


if __name__ == '__main__':
    validate()
