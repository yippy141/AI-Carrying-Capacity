import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {VERSION} from './conversionEngine.ts';
export const ACM_REVIEW_FILES=['lib/acm/parameters.json','lib/conversionEngine.ts','scripts/acm_engine.py','components/acm/Workspace.tsx','components/acm/Charts.tsx','components/acm/ModelNotes.tsx'];
export function acmArtifactDigest(){
 const hash=createHash('sha256');
 for(const file of ACM_REVIEW_FILES)hash.update(file+'\0').update(readFileSync(file)).update('\0');
 return hash.digest('hex');
}
export function requireAcmReview(){
 const review=JSON.parse(readFileSync('lib/acm/review.json','utf8'));
 if(review.version!==VERSION||review.exactUseReview!=='approved'||typeof review.reviewer!=='string'||!review.reviewer.trim()||review.artifactDigest!==acmArtifactDigest())throw new Error('ACM flagship exact-use review pending');
}
