import {readFileSync} from 'node:fs';
import {z} from 'zod';
import {parseCsv,safeUrl} from './registers.ts';
import {reason,reasoningSchema,scenarioSchema} from './fullV1Reasoning.ts';
import {caseModelInputSchema} from './fullV1CaseModel.ts';
const text=z.string().min(1),date=z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const review={reviewStatus:z.literal('staged'),humanReview:z.literal('not_recorded'),lastVerified:date};
const source=z.object({id:text,title:text,organization:text,independentValidation:text,url:safeUrl.refine(x=>x!=='missing'),publicationDate:date.nullable(),version:text,locator:text,evidenceType:text,limit:text,legacyIds:z.array(text),language:z.enum(['en','zh']),translationReview:z.enum(['pending','not_applicable']),reuse:text,revisit:text,...review}).strict();
const observation=z.object({id:text,actorId:text,value:z.union([z.number().finite(),text,z.null()]),unit:text,period:text,definition:text,sourceIds:z.array(text).min(1),locator:text,evidenceType:text,limit:text,...review}).strict().superRefine((o,c)=>{if((o.value===null)!==(o.evidenceType==='missing'))c.addIssue({code:'custom',message:'Missing values must be null and explicitly missing'});});
const actor=z.object({id:text,name:text,affiliation:text,assetLocation:text,control:text,legalAccess:text,sourceIds:z.array(text),evidenceState:z.enum(['source_described','scenario_role'])}).strict();
const caseSchema=z.object({id:text,title:text,question:text,actorIds:z.array(text).min(1),profileIds:z.array(text),observationIds:z.array(text).min(1),sourceIds:z.array(text).min(1),answer:text,rival:text,mechanism:text,outcome:text,interaction:text,signpost:text,unresolved:z.array(text).min(1),reviewStatus:z.literal('staged'),humanReview:z.literal('not_recorded'),analysisDate:date,analysisType:text}).strict();
const provenance=z.object({basis:z.enum(['source','scenario','derived_scenario']),sourceIds:z.array(text),note:text}).strict();
export const fullV1Schema=z.object({sources:z.array(source),observations:z.array(observation),actors:z.array(actor),cases:z.array(caseSchema),reasoning:reasoningSchema,scenarios:z.array(scenarioSchema).length(4),workbench:z.object({inputs:caseModelInputSchema,provenance:z.record(text,provenance),label:text,configuration:z.object({hardware:text,hardwareVintage:text,network:text,softwareVersion:text.nullable(),softwareNote:text,powerVintage:text,priceVintage:text.nullable(),actualWorkloadAnchor:text}).strict()}).strict()}).strict();
export type FullV1Data=z.infer<typeof fullV1Schema>;
export const FULL_V1_PATH='research/strategic-futures/full-v1/v1';
function csvIds(path:string,column:string){const [head,...rows]=parseCsv(readFileSync(path,'utf8'));const idx=head.indexOf(column);if(idx<0)throw new Error('Missing ID column');return rows.map(r=>r[idx]);}
export function legacyIds(){
 const sf=JSON.parse(readFileSync('research/strategic-futures/prototype.json','utf8'));
 const uses=JSON.parse(readFileSync('research/reader-edition/uses.json','utf8'));
 return new Set([...csvIds('data/sources/source_register.csv','source_id'),...csvIds('research/source-register/2026-07-11-deep-research-source-additions.csv','source_id'),...csvIds('research/reader-edition/sources.csv','source_id'),...csvIds('data/profiles/stage_profiles.csv','profile_id'),...sf.sources.map((x:{id:string})=>x.id),...uses.map((x:{id:string})=>x.id)]);
}
export function parseFullV1(raw:unknown,mode:'review-preview'|'publication',legacy:Set<string>){
 const d=fullV1Schema.parse(raw);
 if(mode==='publication')throw new Error('Full-V1 Batch A exact uses and analysis are staged; publication requires a separately authorized release integration');
 const sets=[d.sources,d.observations,d.actors,d.cases,d.scenarios];
 for(const rows of sets)if(new Set(rows.map(x=>x.id)).size!==rows.length)throw new Error('Duplicate full-V1 record');
 const sources=new Set(d.sources.map(x=>x.id)),observations=new Set(d.observations.map(x=>x.id)),actors=new Set(d.actors.map(x=>x.id)),cases=new Set(d.cases.map(x=>x.id));
 const check=(ids:string[],allowed:Set<string>,kind:string)=>{for(const id of ids)if(!allowed.has(id))throw new Error(`Unknown ${kind}: ${id}`);};
 for(const s of d.sources){check(s.legacyIds,legacy,'legacy crosswalk');if(s.language==='zh'&&s.translationReview!=='pending')throw new Error('Chinese source translation remains pending');}
 for(const o of d.observations){check(o.sourceIds,sources,'source');check([o.actorId],actors,'actor');}
 for(const a of d.actors){check(a.sourceIds,sources,'actor source');if(a.evidenceState==='source_described'&&!a.sourceIds.length)throw new Error('Source-described actor needs evidence');}
 for(const c of d.cases){check(c.actorIds,actors,'actor');check(c.observationIds,observations,'observation');check(c.sourceIds,sources,'case source');check(c.profileIds,legacy,'profile');}
 for(const p of d.reasoning.premises)check(p.evidenceIds,observations,'premise evidence');
 for(const r of d.reasoning.rules)check(r.caseIds,cases,'rule case');
 for(const s of d.scenarios)check(Object.values(s.actorRoles),actors,'scenario actor');
 const requiredKeys:string[]=[];
 for(const [group,val] of Object.entries(d.workbench.inputs))if(typeof val==='object')requiredKeys.push(...Object.keys(val).map(k=>`${group}.${k}`));else requiredKeys.push(group);
 if(requiredKeys.length!==Object.keys(d.workbench.provenance).length)throw new Error('Workbench provenance key count mismatch');
 for(const key of requiredKeys){const p=d.workbench.provenance[key];if(!p)throw new Error(`Missing workbench provenance: ${key}`);check(p.sourceIds,observations,'parameter observation');if(p.basis!=='scenario'&&!p.sourceIds.length)throw new Error('Derived/sourced input needs its origin');
  if(p.basis==='source'){
   const [group,field]=key.split('.'),value=(d.workbench.inputs[group as keyof typeof d.workbench.inputs] as unknown as Record<string,unknown>)[field];
   if(p.sourceIds.length!==1||d.observations.find(o=>o.id===p.sourceIds[0])?.value!==value)throw new Error(`Sourced parameter differs from its observation: ${key}`);
  }
 }
 reason(d.reasoning);return d;
}
export function loadFullV1(mode:'review-preview'|'publication'='publication'){
 const read=(name:string)=>JSON.parse(readFileSync(`${FULL_V1_PATH}/${name}.json`,'utf8'));
 return parseFullV1({sources:read('sources'),observations:read('observations'),actors:read('actors'),cases:read('cases'),reasoning:read('reasoning'),scenarios:read('scenarios'),workbench:read('workbench-inputs')},mode,legacyIds());
}

export function deriveExhibits(d:FullV1Data){
 function n(id:string){const o=d.observations.find(o=>o.id===id);if(!o||typeof o.value!=='number')throw new Error(`Numeric observation missing: ${id}`);return o.value;}
 const row=(id:string,title:string,value:number,unit:string,inputIds:string[],formula:string,limit:string)=>({id,title,value,unit,inputIds,formula,limit,kind:'derived_from_named_source_inputs',reviewStatus:'staged'});
 return [
 row('ex-compute-training','Allocation-average pretraining throughput',n('obs-v3-tokens')/n('obs-v3-pretrain')/3600,'tokens/GPU-second',['obs-v3-tokens','obs-v3-pretrain'],'tokens / GPU-hours / 3600 seconds per hour','Reported H800 allocation average; not H100 performance or a serving rate.'),
 row('ex-compute-days','Full-cluster equivalent pretraining time',n('obs-v3-pretrain')/n('obs-v3-gpus')/24,'equivalent days',['obs-v3-pretrain','obs-v3-gpus'],'GPU-hours / GPUs / 24 hours per day','Not actual elapsed calendar time or total development duration.'),
 row('ex-robot-flow','China / US annual installations',n('obs-china-manufacturers-flow')/n('obs-us-manufacturers-flow'),'ratio of annual flows',['obs-china-manufacturers-flow','obs-us-manufacturers-flow'],'China installations / US installations','Same 2024 vintage; rounded source figures; no productivity inference.'),
 row('ex-robot-stock','China / US operational stock',n('obs-china-manufacturers-stock')/n('obs-us-manufacturers-stock'),'ratio of stocks',['obs-china-manufacturers-stock','obs-us-manufacturers-stock'],'China stock / US stock','Stock does not measure operating hours, use intensity or humanoid capability.'),
 row('ex-controller-period','TCV loop period',1e6/n('obs-tcv-frequency'),'microseconds',['obs-tcv-frequency'],'1e6 microseconds per second / Hz','Only part of the loop is allocated to the algorithm; see separate 50 microsecond observation.'),
 row('ex-employment-high','Most-exposed young-worker employment',100*(1+n('obs-canaries-high')/100),'index (own November 2022 = 100)',['obs-canaries-high'],'100 × (1 + reported percentage change/100)','Normalization, not fabricated employment count. Rounded ADP descriptive change.'),
 row('ex-employment-low','Less-exposed young-worker employment',100*(1+n('obs-canaries-low')/100),'index (own November 2022 = 100)',['obs-canaries-low'],'100 × (1 + reported percentage change/100)','Each group has its own denominator. Not a randomized comparison.'),
 row('ex-employment-gap','Shortfall relative to keeping pace',100*(1-(1+n('obs-canaries-high')/100)/(1+n('obs-canaries-low')/100)),'percent relative shortfall',['obs-canaries-high','obs-canaries-low'],'100 × [1 − (1 − 0.11)/(1 + 0.10)]','About 19% from rounded inputs; not unemployment, a 21% relative gap, or a causal AI effect.'),
 ];
}
