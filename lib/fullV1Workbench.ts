import {z} from 'zod';

const nonnegative=z.number().finite().nonnegative();
const positive=z.number().finite().positive();
const fraction=nonnegative.max(1);
const count=nonnegative.int().max(Number.MAX_SAFE_INTEGER);
export type Truth='met'|'not_met'|'unknown';
const truth=z.enum(['met','not_met','unknown']);
const checked=(n:number)=>{if(!Number.isFinite(n)||n>Number.MAX_SAFE_INTEGER)throw new Error('Result exceeds supported finite precision');return n;};

/** SI units throughout: GB=1e9 bytes, TB/s=1e12 bytes/s, TFLOP/s=1e12 FLOP/s.
 * Roofline/resource bound for a declared task, never achieved application speed.
 * No automatic cross-precision, sparse/dense, training/serving comparison. */
export const computeInputSchema=z.object({
 workloadId:z.string().min(1),mode:z.enum(['training','serving']),
 precision:z.enum(['FP8','BF16','FP16','FP32']),sparsity:z.enum(['dense','2:4']),
 deviceCount:count.positive(),peakTflops:positive,peakPrecision:z.enum(['FP8','BF16','FP16','FP32']),peakSparsity:z.enum(['dense','2:4']),
 memoryGB:positive,memoryBandwidthTBs:positive,devicePowerW:positive,
 operationsPerTask:positive,bytesFromMemoryPerTask:positive,residentBytes:positive,
 communicationBytesPerTask:nonnegative,aggregateNetworkGBs:positive.nullable(),
 parallelEfficiency:fraction.positive().nullable(),usableMemoryFraction:fraction.positive(),
 validatedSharding:truth,legalAccess:truth,softwareCompatible:truth,
 facilityPowerKW:nonnegative.nullable(),pue:z.number().finite().min(1),
 availabilityFraction:fraction,seconds:positive,achievedTasksPerSecond:nonnegative.nullable(),
 pricePerDeviceHour:nonnegative.nullable(),priceCurrency:z.string().min(1).nullable(),
}).strict().superRefine((x,ctx)=>{
 if(x.precision!==x.peakPrecision||x.sparsity!==x.peakSparsity)ctx.addIssue({code:'custom',message:'Workload and advertised operation conventions must match'});
 if((x.pricePerDeviceHour===null)!==(x.priceCurrency===null))ctx.addIssue({code:'custom',message:'A price needs its currency; missing price stays null'});
});
export type ComputeInput=z.infer<typeof computeInputSchema>;
export function usableCompute(raw:ComputeInput){
 const x=computeInputSchema.parse(raw);
 const computeCeiling=checked(x.peakTflops*1e12/x.operationsPerTask*x.deviceCount);
 const memoryCeiling=checked(x.memoryBandwidthTBs*1e12/x.bytesFromMemoryPerTask*x.deviceCount);
 const networkCeiling=x.communicationBytesPerTask===0?null:x.aggregateNetworkGBs===null?null:checked(x.aggregateNetworkGBs*1e9/x.communicationBytesPerTask);
 const components=[computeCeiling,memoryCeiling,...networkCeiling===null?[]:[networkCeiling]];
 const idealCeiling=Math.min(...components);
 const modeledCeiling=x.parallelEfficiency===null?null:idealCeiling*x.parallelEfficiency;
 const memoryCapacityBytes=checked(x.memoryGB*1e9*x.deviceCount*x.usableMemoryFraction);
 const memoryFit:Truth=x.residentBytes>memoryCapacityBytes?'not_met':x.deviceCount===1?'met':x.validatedSharding;
 const requiredFacilityKW=checked(x.deviceCount*x.devicePowerW/1000*x.pue);
 const powerFit:Truth=x.facilityPowerKW===null?'unknown':x.facilityPowerKW>=requiredFacilityKW?'met':'not_met';
 const conditions=[memoryFit,powerFit,x.legalAccess,x.softwareCompatible];
 const feasibility:Truth=conditions.includes('not_met')?'not_met':conditions.includes('unknown')?'unknown':'met';
 const networkKnown=x.communicationBytesPerTask===0||x.aggregateNetworkGBs!==null;
 const taskBound=feasibility==='not_met'?0:feasibility==='unknown'||modeledCeiling===null||!networkKnown?null:checked(modeledCeiling*x.availabilityFraction*x.seconds);
 // An observation is independent of a sensitivity multiplier, but must obey ideal physical bounds.
 if(x.achievedTasksPerSecond!==null&&(x.achievedTasksPerSecond>idealCeiling*(1+1e-9)||feasibility==='not_met'&&x.achievedTasksPerSecond>0))throw new Error('Achieved result contradicts declared physical conditions');
 return {kind:'conditional_resource_upper_bound' as const,unit:'declared tasks',computeCeiling,memoryCeiling,networkCeiling,idealCeiling,modeledCeiling,
  memoryCapacityBytes,memoryFit,requiredFacilityKW,powerFit,feasibility,taskBound,
  achievedTasksPerSecond:x.achievedTasksPerSecond,
  rentalCost:x.pricePerDeviceHour===null?null:checked(x.pricePerDeviceHour*x.deviceCount*x.seconds/3600),
  currency:x.priceCurrency,
  trace:[
   {rule:'compute',formula:'devices × peak TFLOP/s × 1e12 / FLOP per task',value:computeCeiling,unit:'tasks/s'},
   {rule:'memory',formula:'devices × bandwidth TB/s × 1e12 / bytes read per task',value:memoryCeiling,unit:'tasks/s'},
   {rule:'network',formula:'aggregate GB/s × 1e9 / communication bytes per task; omitted only if zero traffic',value:networkCeiling,unit:'tasks/s'},
   {rule:'usable',formula:'min(resource ceilings) × stipulated parallel efficiency × availability × elapsed seconds, subject to access/software/memory/power',value:taskBound,unit:'tasks'},
  ],
  limits:['Upper bounds omit latency, kernel scheduling and host/storage overhead. Device memory pooling requires validated sharding. A bound is not a throughput prediction.','Facility power here covers accelerator load × PUE only; unmodeled host/network load makes this an optimistic power requirement.','No market price or national calibration is imputed. Missing communication efficiency prevents a finite scenario task result.']};
}

export const trainingAccountSchema=z.object({tokens:positive,gpuHours:positive,gpus:count.positive(),usdPerGpuHour:nonnegative.nullable()}).strict();
export function trainingAccount(raw:z.infer<typeof trainingAccountSchema>){
 const x=trainingAccountSchema.parse(raw);
 return {tokensPerGpuHour:checked(x.tokens/x.gpuHours),equivalentFullClusterDays:checked(x.gpuHours/x.gpus/24),rentalAccountingUSD:x.usdPerGpuHour===null?null:checked(x.gpuHours*x.usdPerGpuHour),
  label:'Accounting derived from reported workload totals; full-cluster equivalent days are not measured elapsed calendar time. Rental arithmetic excludes earlier experiments and development costs.'};
}

/** Supply is usable finished magnet mass, never oxide or elemental rare-earth mass.
 * Capacity/ramp/yield and other demand refer to the same period and material grade. */
export const embodimentInputSchema=z.object({
 periodYears:positive,shipmentDemandPerYear:nonnegative,actuatorsPerRobot:count,
 magnetKgPerActuator:nonnegative,thriftingFraction:fraction,
 grossMagnetCapacityKgPerYear:nonnegative.nullable(),rampFraction:fraction,qualificationYield:fraction,
 competingQualifiedDemandKgPerYear:nonnegative,openingQualifiedInventoryKg:nonnegative,inventoryDrawKg:nonnegative,
 assemblyCapacityPerYear:nonnegative,integrationCapacityPerYear:nonnegative,
 openingInstalledRobots:count,retiredRobots:count,uptime:fraction,
 newCohortOperatingFraction:fraction,hoursPerYear:positive.max(8784),
}).strict().superRefine((x,ctx)=>{
 if(x.inventoryDrawKg>x.openingQualifiedInventoryKg)ctx.addIssue({code:'custom',message:'Inventory draw exceeds opening stock'});
 if(x.retiredRobots>x.openingInstalledRobots)ctx.addIssue({code:'custom',message:'Retirements exceed opening installed stock'});
});
export type EmbodimentInput=z.infer<typeof embodimentInputSchema>;
export function qualifiedEmbodiment(raw:EmbodimentInput){
 const x=embodimentInputSchema.parse(raw);
 const magnetKgPerRobot=checked(x.actuatorsPerRobot*x.magnetKgPerActuator*(1-x.thriftingFraction));
 const annualDemandKg=checked(x.shipmentDemandPerYear*magnetKgPerRobot);
 const qualifiedAnnualKg=x.grossMagnetCapacityKgPerYear===null?null:checked(x.grossMagnetCapacityKgPerYear*x.rampFraction*x.qualificationYield);
 const residualFlowKg=qualifiedAnnualKg===null?null:Math.max(0,qualifiedAnnualKg-x.competingQualifiedDemandKgPerYear);
 const availableKg=residualFlowKg===null?null:checked(residualFlowKg*x.periodYears+x.inventoryDrawKg);
 const materialLimit=magnetKgPerRobot===0?null:availableKg===null?null:Math.floor(availableKg/magnetKgPerRobot);
 const nonmaterialLimit=Math.floor(Math.min(x.shipmentDemandPerYear,x.assemblyCapacityPerYear,x.integrationCapacityPerYear)*x.periodYears);
 const deliveries=magnetKgPerRobot>0&&materialLimit===null?null:Math.min(nonmaterialLimit,materialLimit??nonmaterialLimit);
 const closingInstalled=deliveries===null?null:checked(x.openingInstalledRobots-x.retiredRobots+deliveries);
 const usefulRobotHours=deliveries===null?null:checked((x.openingInstalledRobots-x.retiredRobots+deliveries*x.newCohortOperatingFraction)*x.hoursPerYear*x.periodYears*x.uptime);
 const limits={demand:Math.floor(x.shipmentDemandPerYear*x.periodYears),assembly:Math.floor(x.assemblyCapacityPerYear*x.periodYears),integration:Math.floor(x.integrationCapacityPerYear*x.periodYears),magnets:materialLimit};
 return {kind:'stipulated_sensitivity' as const,magnetKgPerRobot,annualDemandKg,qualifiedAnnualKg,residualFlowKg,availableKg,materialLimit,nonmaterialLimit,deliveries,closingInstalled,usefulRobotHours,
  closingReservedInventoryKg:x.openingQualifiedInventoryKg-x.inventoryDrawKg,
  unusedAvailableMagnetKg:availableKg===null||deliveries===null?null:Math.max(0,availableKg-deliveries*magnetKgPerRobot),
  binding:deliveries===null?[]:Object.entries(limits).filter(([,v])=>v===deliveries).map(([k])=>k),
  trace:[
   {rule:'demand',formula:'shipments/year × actuators/robot × kg/actuator × (1 − thrifting)',value:annualDemandKg,unit:'kg finished magnets/year'},
   {rule:'supply',formula:'max(0, capacity × ramp × qualification yield − competing demand) × years + bounded inventory draw',value:availableKg,unit:'kg qualified magnets'},
   {rule:'delivery',formula:'min(demand, material units, assembly, integration), rounded down to whole robots',value:deliveries,unit:'robots delivered in period'},
   {rule:'use',formula:'(opening stock − retirements + deliveries × cohort operating fraction) × hours/year × years × uptime',value:usefulRobotHours,unit:'robot operating hours; no productivity equivalence'},
  ],
  limits:['All example material intensities and capacity allocations are scenario assumptions, not calibrated humanoid demand.','Competing demand is senior on new flow; inventory draw is separately reserved for modeled robots. Qualification yield applies once; recycling is excluded. Unused reserved supply is reported separately from undrawn inventory.','Zero magnet mass permits a substitute form factor only by stipulation; no cost/reliability equivalence is implied.','Retirements are assumed at period start; cohort operating fraction specifies average in-period operation. No robot-hour is automatically a labor-hour or welfare gain.']};
}

export const scienceInputSchema=z.object({controllerBudgetMicroseconds:positive,worstCaseControllerMicroseconds:nonnegative.nullable(),requiredFullPowerYears:positive,achievedAvailability:fraction.nullable()}).strict();
export function scienceConstraints(raw:z.infer<typeof scienceInputSchema>){
 const x=scienceInputSchema.parse(raw);
 const timing:Truth=x.worstCaseControllerMicroseconds===null?'unknown':x.worstCaseControllerMicroseconds<=x.controllerBudgetMicroseconds?'met':'not_met';
 const calendarExposureYears=x.achievedAvailability===null||x.achievedAvailability===0?null:checked(x.requiredFullPowerYears/x.achievedAvailability);
 return {timing,calendarExposureYears,exposureState:x.achievedAvailability===0?'not_met':x.achievedAvailability===null?'unknown':'met',
  trace:[{rule:'timing',formula:'worst-case controller time ≤ allocated controller budget',value:x.worstCaseControllerMicroseconds,unit:'microseconds'},
   {rule:'exposure',formula:'required full-power years / achieved availability',value:calendarExposureYears,unit:'calendar years after available irradiation service'}],
  limits:['Timing is necessary for this controller envelope; closed-loop reliability, safe transfer and approval remain independent.','Exposure arithmetic uses a design target and stipulated achieved availability, excludes construction and post-irradiation acceptance, and never derives a plant date. Zero availability means no finite exposure duration.']};
}
