import {buildAdoptionDepthFigureModel,type AdoptionDepthObservation} from '@/lib/adoptionDepth';
export function AdoptionPreview({observations}:{observations:AdoptionDepthObservation[]}) {
 const {ecb}=buildAdoptionDepthFigureModel(observations);
 const labels=['Not in use','Experimental / infrequent','Moderate use','Significant use'];
 return <figure className="acm-adoption-snapshot"><figcaption>ECB SAFE · euro area · Q4 2025<br/><span>Weighted respondents; reported use intensity</span></figcaption>
 {ecb.rows.map((row,i)=><div key={row.observation_id}><span>{labels[i]}</span><div className="acm-adoption-track"><i style={{width:`${row.value}%`}}/></div><strong>{row.value}%</strong></div>)}
 <p>Axis 0–100%. Reported shares sum to {ecb.reportedTotal}%; the residual is unallocated. This is not a US–China comparison.</p>
 </figure>;
}
