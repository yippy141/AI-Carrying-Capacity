import {ModelWorkspace} from '@/components/conversion/ModelWorkspace';
import {loadV2} from '@/lib/conversion/dataV2';
export default function ModelPage(){
 const mode=process.env.READER_EDITION_MODE==='review-preview'?'review-preview':'publication';
 return <ModelWorkspace catalog={loadV2(mode)} mode={mode}/>;
}
