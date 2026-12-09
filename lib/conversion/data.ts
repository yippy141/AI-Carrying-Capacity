import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {catalogSchema,runSchema} from './types.ts';
import type {BuildMode} from '../buildPolicy.ts';
export function conversionArtifactDigest(){return createHash('sha256').update(readFileSync('public/reader/conversion-v1/catalog.json')).digest('hex');}
export function requireConversionUseReview(){
 const review=JSON.parse(readFileSync('research/strategic-futures/conversion-v1/use-review.json','utf8'));
 if(review.artifact_digest!==conversionArtifactDigest())throw new Error('Conversion model exact-use artifact review pending');
 if(review.model_version!=='conversion-1.0.0'||review.exactUseReview!=='approved'||typeof review.reviewer!=='string'||!review.reviewer.trim())throw new Error('Conversion model exact-use review pending');
}
export function loadConversion(mode:BuildMode='publication'){
 if(mode==='publication')requireConversionUseReview();
 const catalog=catalogSchema.parse(JSON.parse(readFileSync('public/reader/conversion-v1/catalog.json','utf8')));
 const baseline=runSchema.parse(JSON.parse(readFileSync('public/reader/conversion-v1/baseline.json','utf8')));
 if(catalog.runs.find(r=>r.preset_id==='baseline')?.input_hash!==baseline.input_hash)throw new Error('Catalog/run mismatch');
 return {catalog,baseline};
}
