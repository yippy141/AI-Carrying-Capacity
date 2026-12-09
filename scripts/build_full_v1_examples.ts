import {writeFileSync,readFileSync} from 'node:fs';
import {loadFullV1,deriveExhibits,FULL_V1_PATH} from '../lib/fullV1Data.ts';
import {runCaseModel} from '../lib/fullV1CaseModel.ts';
import {runScenario} from '../lib/fullV1Reasoning.ts';
const d=loadFullV1('review-preview'),input=d.workbench.inputs;
const diffusion=d.scenarios.find(s=>s.id==='diffusion')!;
const before=runCaseModel(d.reasoning,diffusion,input);
const changed=structuredClone(input);changed.embodiment.integrationCapacityPerYear=8000;
const after=runCaseModel(d.reasoning,diffusion,changed);
const moreMagnets=structuredClone(input);moreMagnets.embodiment.grossMagnetCapacityKgPerYear=80000;
const materialOnly=runCaseModel(d.reasoning,diffusion,moreMagnets);
const small=structuredClone(input);small.compute.deviceCount=8;
const memory=runCaseModel(d.reasoning,diffusion,small);
const alt={...diffusion,id:'accepted-alternative-assurance',overrides:{...diffusion.overrides,alternative_assurance_accepted:'met' as const,irradiation_applicable:'unknown' as const}};
const alternate=runScenario(d.reasoning,alt);
const outcome=(result:typeof before,id:string)=>result.outputs.find(o=>o.id===id)!;
const save=(name:string,x:unknown)=>{
 const path=`${FULL_V1_PATH}/${name}.json`,content=JSON.stringify(x,null,2)+'\n';
 if(process.argv.includes('--check')){if(readFileSync(path,'utf8')!==content)throw new Error(`Generated full-V1 artifact drift: ${path}`);}
 else writeFileSync(path,content);
};
save('exhibits',deriveExhibits(d));
save('worked-examples',{
 label:'Computed Batch A examples; every changed numerical input is a stipulated sensitivity. Human review not recorded.',
 defaultInputs:input,parameterProvenance:d.workbench.provenance,configuration:d.workbench.configuration,
 compute:{sixteenDevices:before.workbenches.compute,eightDevices:memory.workbenches.compute},
 embodiment:{baseline:before.workbenches.embodiment,doubleMagnetCapacity:materialOnly.workbenches.embodiment,expandIntegration:after.workbenches.embodiment},
 science:{baseline:before.workbenches.science,alternativeAssurance:alternate.outputs.filter(o=>['accepted_material_route','dependable_electricity'].includes(o.id))},
 futures:d.scenarios.map(s=>{const result=runCaseModel(d.reasoning,s,input);return {scenario:result.scenario,outcomes:result.outputs.filter(o=>o.kind==='outcome')};}),
});
const c=d.cases.find(c=>c.id==='case-embodied')!;
save('design-content-fixture',{
 fixtureKind:'real_records_only',status:'staged',case:{id:c.id,title:c.title,question:c.question,outcome:c.outcome,reviewStatus:c.reviewStatus,humanReview:c.humanReview},
 actors:d.actors.filter(a=>['china-manufacturers','us-manufacturers'].includes(a.id)),
 observations:d.observations.filter(o=>['obs-china-manufacturers-flow','obs-us-manufacturers-flow','obs-china-manufacturers-stock','obs-us-manufacturers-stock'].includes(o.id)),
 sources:d.sources.filter(s=>['v1-src-ifr','v1-src-ifr-density','v1-src-ifr-2025'].includes(s.id)),
 exhibits:deriveExhibits(d).filter(e=>e.id.startsWith('ex-robot')),
 instructions:'Use these exact same records for cartographic-atlas and comparative-workbench compositions. Group actors separately from processes. Distinct stock and flow panels. No area/width/position encoding of unmeasured power; no national scores. Pair only with the separately labelled changed-scenario fixture.',
});
save('changed-scenario-fixture',{
 fixtureKind:'scenario_sensitivity_not_observation',selectedCaseId:c.id,selectedActorId:'china-manufacturers',actorScopeNote:'Actor selection provides context only. These numerical assumptions are not calibrated Chinese or US capacities.',scenario:diffusion,
 baselineInputs:input,changedInputs:changed,parameterProvenance:d.workbench.provenance,
 explicitChange:{path:'embodiment.integrationCapacityPerYear',before:5000,after:8000,unit:'robots/year',basis:'scenario'},
 before:before.workbenches.embodiment,after:after.workbenches.embodiment,
 outcomeBefore:outcome(before,'industrial_service'),outcomeAfter:outcome(after,'industrial_service'),
 countercase:{change:'Double gross magnet capacity while retaining original integration',result:materialOnly.workbenches.embodiment},
 instructions:'Keep this scenario visually distinct from observed IFR data. Show changed input, binding constraint, deliveries, operating hours and full conditional outcome trace. No national calibrated result.',
});
console.log(process.argv.includes('--check')?'All generated full-V1 artifacts match their inputs.':'Rebuilt staged exhibits, worked examples, real-record design fixture and separate changed-scenario fixture.');
