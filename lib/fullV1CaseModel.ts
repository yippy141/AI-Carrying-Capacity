import {usableCompute,qualifiedEmbodiment,scienceConstraints,computeInputSchema,embodimentInputSchema,scienceInputSchema} from './fullV1Workbench.ts';
import {reasoningSchema,runScenario,scenarioSchema} from './fullV1Reasoning.ts';
import type {Truth} from './fullV1Workbench.ts';
import type {ReasoningInput,Scenario} from './fullV1Reasoning.ts';
import {z} from 'zod';

export const caseModelInputSchema=z.object({compute:computeInputSchema,embodiment:embodimentInputSchema,science:scienceInputSchema,requiredComputeTasks:z.number().finite().positive(),requiredDeliveredRobots:z.number().finite().positive(),requiredRobotHours:z.number().finite().positive()}).strict();
export type CaseModelInput=z.infer<typeof caseModelInputSchema>;
export const caseStateSchema=z.object({version:z.literal(1),caseId:z.string().min(1),actorId:z.string().min(1),scenario:scenarioSchema,inputs:caseModelInputSchema}).strict();
export type CaseState=z.infer<typeof caseStateSchema>;
export function exportCaseState(state:CaseState){return JSON.stringify(caseStateSchema.parse(state));}
export function importCaseState(serialized:string,catalog:{caseIds:string[];actorIds:string[]}){
 if(serialized.length>50000)throw new Error('Case-state payload too large');
 const state=caseStateSchema.parse(JSON.parse(serialized));
 if(!catalog.caseIds.includes(state.caseId)||!catalog.actorIds.includes(state.actorId))throw new Error('Unknown selected case or actor');
 return state;
}
/** Resource bounds supply necessary envelopes. Validated throughput/quality
 * remain separate uncertain responses, so an optimistic ceiling cannot prove service. */
export function runCaseModel(base:ReasoningInput,scenario:Scenario,raw:CaseModelInput){
 const x=caseModelInputSchema.parse(raw),c=usableCompute(x.compute),e=qualifiedEmbodiment(x.embodiment),s=scienceConstraints(x.science);
 const bound=(value:number|null,target:number):Truth=>value===null?'unknown':value>=target?'met':'not_met';
 const gates={compute_resource_envelope:bound(c.taskBound,x.requiredComputeTasks),material_delivery_envelope:bound(e.deliveries,x.requiredDeliveredRobots),material_operating_envelope:bound(e.usefulRobotHours,x.requiredRobotHours),controller_timing:s.timing};
 const parsed=scenarioSchema.parse(scenario);
 for(const id of Object.keys(gates))if(id in parsed.overrides)throw new Error(`Use the workbench inputs to change ${id}, not a desired result override`);
 const b=reasoningSchema.parse(base);
 for(const id of Object.keys(gates))if(!b.premises.some(p=>p.id===id))throw new Error(`Missing workbench gate ${id}`);
 const withGates={...b,premises:b.premises.map(p=>p.id in gates?{...p,value:gates[p.id as keyof typeof gates],kind:'scenario_stipulation' as const,basis:'scenario' as const,explanation:`Computed necessary envelope from the separately displayed workbench trace. ${p.explanation}`} : p)};
 return {workbenches:{compute:c,embodiment:e,science:s},requirements:{computeTasks:x.requiredComputeTasks,deliveredRobots:x.requiredDeliveredRobots,robotHours:x.requiredRobotHours},gates,...runScenario(withGates,parsed)};
}
