import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {catalogV2Schema} from './v2.ts';
import type {BuildMode} from '../buildPolicy.ts';
export function requireV2Review(){
 const raw=readFileSync('public/reader/conversion-v2/catalog.json');
 const review=JSON.parse(readFileSync('research/strategic-futures/conversion-v2/use-review.json','utf8'));
 if(review.model_version!=='conversion-2.0.0'||review.artifact_digest!==createHash('sha256').update(raw).digest('hex')||review.exactUseReview!=='approved'||!review.reviewer?.trim())throw new Error('AI Conversion Model v2 exact-use review pending');
}
export function loadV2(mode:BuildMode='publication'){
 if(mode==='publication')requireV2Review();
 return catalogV2Schema.parse(JSON.parse(readFileSync('public/reader/conversion-v2/catalog.json','utf8')));
}
