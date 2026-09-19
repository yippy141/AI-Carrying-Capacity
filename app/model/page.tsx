import {ConversionView} from '@/components/conversion/ConversionView';
import {loadConversion} from '@/lib/conversion/data';
export default function ModelPage(){
 const mode=process.env.READER_EDITION_MODE==='review-preview'?'review-preview':'publication';
 const {catalog,baseline}=loadConversion(mode);
 return <ConversionView catalog={catalog} baseline={baseline} mode={mode}/>;
}
