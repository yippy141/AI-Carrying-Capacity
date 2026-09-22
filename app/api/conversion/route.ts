import {spawn} from 'node:child_process';
import {NextRequest,NextResponse} from 'next/server';
import {inputV2Schema} from '@/lib/conversion/v2';
import {productionEnvironment} from '@/lib/buildPolicy';
export const runtime='nodejs';
export const dynamic='force-dynamic';
let active=0;
export async function POST(req:NextRequest){
 const host=req.headers.get('host')??'';
 const origin=req.headers.get('origin');
 if(process.env.ACM_LOCAL_RUNS!=='1'||process.env.READER_EDITION_MODE!=='review-preview'||process.env.VERCEL||productionEnvironment(process.env)||!/^127\.0\.0\.1:\d+$|^localhost:\d+$/.test(host)||origin!==`http://${host}`||(req.headers.has('x-forwarded-host')&&req.headers.get('x-forwarded-host')!==host))return NextResponse.json({error:'Local calculation is disabled. Use npm run start:model on loopback.'},{status:403});
 if(active>=2)return NextResponse.json({error:'Two calculations are already running. Try again.'},{status:429});
 let payload;
 try{
  const length=Number(req.headers.get('content-length')??'0');if(length>180000)throw new Error('Input too large');
  const text=await req.text();if(text.length>180000)throw new Error('Input too large');
  const value=JSON.parse(text);
  if(!['run','compare'].includes(value.action)||Object.keys(value).some(k=>!['action','inputs'].includes(k)))throw new Error('Unknown request');
  payload={action:value.action,inputs:inputV2Schema.parse(value.inputs)};
 }catch{return NextResponse.json({error:'Invalid model input. Restore a model-2 export or use Reset.'},{status:400});}
 active++;
 try{
  const output=await new Promise<string>((resolve,reject)=>{
   const child=spawn('python3',['scripts/run_conversion_v2.py','--stdin'],{cwd:process.cwd(),stdio:['pipe','pipe','pipe']});
   let stdout='';let stderr='';
   const timer=setTimeout(()=>{child.kill('SIGKILL');reject(new Error('Calculation exceeded the five-second limit'));},5000);
   child.stdout.on('data',chunk=>{stdout+=chunk;if(stdout.length>8_000_000){child.kill('SIGKILL');reject(new Error('Result exceeded local limit'));}});
   child.stderr.on('data',chunk=>{stderr+=String(chunk).slice(0,4000);});
   child.on('error',error=>{clearTimeout(timer);reject(error);});
   child.on('close',code=>{clearTimeout(timer);if(code===0)resolve(stdout);else reject(new Error(stderr.slice(0,1200)||'Python runner failed'));});
   child.stdin.on('error',()=>{});child.stdin.end(JSON.stringify(payload));
  });
  return new NextResponse(output,{headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
 }catch(error){return NextResponse.json({error:error instanceof Error?error.message:'Calculation failed'},{status:422});}
 finally{active--;}
}
