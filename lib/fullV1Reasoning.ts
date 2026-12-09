import {z} from 'zod';
import type {Truth} from './fullV1Workbench.ts';

export type Expression={ref:string}|{all:Expression[]}|{any:Expression[]}|{not:Expression};
export type Premise={id:string;kind:'present_condition'|'intervention'|'uncertain_response'|'scenario_stipulation';value:Truth;basis:'observation'|'scenario'|'hypothesis'|'missing';evidenceIds:string[];explanation:string};
export type Rule={id:string;kind:'derived_constraint'|'outcome';expression:Expression;explanation:string;caseIds:string[]};
export type Trace={id:string;state:Truth;kind:string;explanation:string;basis?:string;evidenceIds?:string[];operator?:string;children?:Trace[]};
const text=z.string().min(1),truth=z.enum(['met','not_met','unknown']);
const expressionSchema:z.ZodType<Expression>=z.lazy(()=>z.union([
 z.object({ref:text}).strict(),z.object({all:z.array(expressionSchema).min(1)}).strict(),
 z.object({any:z.array(expressionSchema).min(1)}).strict(),z.object({not:expressionSchema}).strict(),
]));
export const premiseSchema=z.object({id:text,kind:z.enum(['present_condition','intervention','uncertain_response','scenario_stipulation']),value:truth,basis:z.enum(['observation','scenario','hypothesis','missing']),evidenceIds:z.array(text),explanation:text}).strict().superRefine((p,c)=>{
 if(p.basis==='missing'&&p.value!=='unknown')c.addIssue({code:'custom',message:'Missing evidence cannot resolve a condition'});
 if(p.basis==='observation'&&!p.evidenceIds.length)c.addIssue({code:'custom',message:'An observed premise requires evidence'});
 if(p.basis==='observation'&&p.kind!=='present_condition')c.addIssue({code:'custom',message:'An observed fact cannot silently become a future response'});
});
export const ruleSchema=z.object({id:text,kind:z.enum(['derived_constraint','outcome']),expression:expressionSchema,explanation:text,caseIds:z.array(text).min(1)}).strict();
export const reasoningSchema=z.object({premises:z.array(premiseSchema),rules:z.array(ruleSchema)}).strict();
export type ReasoningInput=z.infer<typeof reasoningSchema>;

/** Strong Kleene logic: a known sufficient alternative may succeed even with
 * unknown alternatives. NOT unknown remains unknown. No probability or score. */
export function reason(raw:ReasoningInput){
 const x=reasoningSchema.parse(raw),ids=[...x.premises,...x.rules].map(p=>p.id);
 if(new Set(ids).size!==ids.length)throw new Error('Duplicate premise/rule ID');
 const premises=new Map(x.premises.map(p=>[p.id,p]));
 const rules=new Map(x.rules.map(r=>[r.id,r]));
 const cache=new Map<string,Trace>(),visiting=new Set<string>();
 function expression(e:Expression):Trace{
  if('ref' in e)return node(e.ref);
  if('not' in e){const child=expression(e.not);return {id:'not',kind:'expression',operator:'not',state:child.state==='unknown'?'unknown':child.state==='met'?'not_met':'met',explanation:'Negation preserves unknown.',children:[child]};}
  const op='all' in e?'all':'any',children=('all' in e?e.all:e.any).map(expression),states=children.map(c=>c.state);
  const state:Truth=op==='all'?(states.includes('not_met')?'not_met':states.includes('unknown')?'unknown':'met'):(states.includes('met')?'met':states.includes('unknown')?'unknown':'not_met');
  return {id:op,kind:'expression',operator:op,state,explanation:op==='all'?'Joint prerequisites.':'Alternative sufficient paths within this declared model.',children};
 }
 function node(id:string):Trace{
  if(cache.has(id))return cache.get(id)!;
  if(visiting.has(id))throw new Error(`Cyclic same-step dependency: ${id}; represent feedback in a later explicit step`);
  const p=premises.get(id);if(p){const t={id,state:p.value,kind:p.kind,basis:p.basis,evidenceIds:p.evidenceIds,explanation:p.explanation};cache.set(id,t);return t;}
  const r=rules.get(id);if(!r)throw new Error(`Unknown dependency: ${id}`);
  visiting.add(id);const result=expression(r.expression);visiting.delete(id);
  const t={id,state:result.state,kind:r.kind,explanation:r.explanation,children:[result]};cache.set(id,t);return t;
 }
 const outputs=x.rules.map(r=>node(r.id));
 return {kind:'conditional_feasibility' as const,outputs,traceVersion:1,
  interpretation:'Met means the declared prerequisites hold within this model. Not met blocks this specified route, not every possible real-world route. Unknown is indeterminate. No forecast probability or derived event date.'};
}

export type Scenario={id:string;title:string;horizon:string;actorRoles:Record<string,string>;overrides:Record<string,Truth>;budget:{total:number;research:number;deployment:number;procurement:number;adjustment:number};note:string};
export const scenarioSchema=z.object({id:text,title:text,horizon:text,actorRoles:z.record(text,text),overrides:z.record(text,truth),budget:z.object({total:z.number().finite().nonnegative(),research:z.number().finite().nonnegative(),deployment:z.number().finite().nonnegative(),procurement:z.number().finite().nonnegative(),adjustment:z.number().finite().nonnegative()}).strict(),note:text}).strict().superRefine((s,c)=>{
 const b=s.budget;if(b.research+b.deployment+b.procurement+b.adjustment>b.total+1e-9)c.addIssue({code:'custom',message:'A finite discretionary agenda cannot be allocated more than once'});
});
export function runScenario(base:ReasoningInput,raw:Scenario){
 const s=scenarioSchema.parse(raw),validated=reasoningSchema.parse(base),ids=new Set(validated.premises.map(p=>p.id));
 for(const id of Object.keys(s.overrides))if(!ids.has(id))throw new Error(`Scenario cannot set a derived conclusion or unknown premise: ${id}`);
 const budgetConditions:Record<string,Truth>={research_funded:s.budget.research>0?'met':'not_met',deployment_funded:s.budget.deployment>0?'met':'not_met',procurement_funded:s.budget.procurement>0?'met':'not_met',adjustment_funded:s.budget.adjustment>0?'met':'not_met'};
 for(const id of Object.keys(budgetConditions))if(id in s.overrides)throw new Error('Budget eligibility must come from the finite budget');
 const changes={...s.overrides,...budgetConditions};
 const premises=validated.premises.map(p=>p.id in changes?{...p,value:changes[p.id],basis:'scenario' as const,kind:p.kind==='present_condition'?'scenario_stipulation' as const:p.kind,explanation:`Scenario ${s.id}: ${p.explanation} Historical evidence remains attached as context, not proof of this future value.`}:p);
 return {scenario:s,...reason({premises,rules:validated.rules}),limits:['Budget units are stipulated agenda units, not dollars or growth coefficients; positive allocation is eligibility, not sufficiency.','Actor roles and scenario dates are stipulations; changing an affiliation does not change model performance.','Technical response, coalition compliance and benefit transmission remain independent of policy announcements.']};
}
export function compareScenarios(base:ReasoningInput,before:Scenario,after:Scenario){
 const a=runScenario(base,before),b=runScenario(base,after);
 return {before:a,after:b,changedInputs:Object.keys({...before.overrides,...after.overrides}).filter(k=>before.overrides[k]!==after.overrides[k]),budgetBefore:before.budget,budgetAfter:after.budget,
  changedStates:a.outputs.flatMap((o,i)=>o.state===b.outputs[i].state?[]:[{id:o.id,before:o.state,after:b.outputs[i].state,beforeTrace:o,afterTrace:b.outputs[i]}])};
}
export function exportScenario(s:Scenario){return JSON.stringify({version:1,scenario:scenarioSchema.parse(s)});}
export function importScenario(serialized:string){if(serialized.length>30000)throw new Error('Scenario payload too large');const d=z.object({version:z.literal(1),scenario:scenarioSchema}).strict().parse(JSON.parse(serialized));return d.scenario;}
