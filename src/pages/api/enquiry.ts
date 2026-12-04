import type { APIRoute } from 'astro';
import {enquiryOptions,foodServices,weddingService,weddingMeals} from '../../config/celebrations';
import {business} from '../../config/business';
const allowed = new Set(enquiryOptions);
export const POST: APIRoute = async ({request})=>{
 const reply=(message:string,status:number)=>new Response(request.headers.get('accept')?.includes('application/json')?JSON.stringify({message}):`${message}\nReturn to the previous page to edit your enquiry.`,{status,headers:{'Content-Type':request.headers.get('accept')?.includes('application/json')?'application/json':'text/plain; charset=utf-8','Cache-Control':'no-store'}});
 if(!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))return reply('Unsupported enquiry format.',415);
 const reader=request.body?.getReader();if(!reader)return reply('Missing enquiry details.',400);
 let bytes=0, raw='';const decoder=new TextDecoder();
 try{while(true){const {value,done}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>16000){await reader.cancel();return reply('The enquiry is too long.',413);}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();}catch{return reply('Unable to read the enquiry.',400);}
 const fields=new URLSearchParams(raw);const get=(name:string)=>fields.get(name)?.trim()||'';
 if(get('website'))return reply('Unable to send the enquiry.',400);
 const name=get('name'), phone=get('phone'), email=get('email'), service=get('service'), date=get('date'), location=get('location'), notes=get('notes');
 const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const parsed=new Date(date);
 if(!name||name.length>100||phone.length>20||!/^\+?[1-9]\d{9,14}$/.test(phone.replace(/[\s()-]/g,''))||email.length>150||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||!allowed.has(service)||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(parsed.getTime())||parsed.toISOString().slice(0,10)!==date||date<today||!location||location.length>150||notes.length>2000)return reply('Please check your contact details, selected service and event date.',422);
 const guests=get('guests'), food=get('food'), weddingEvents=get('weddingEvents'), meals=get('meals');
 const isFood=foodServices.includes(service), isWedding=service===weddingService;
 if(isFood && (!/^[1-9]\d*$/.test(guests)||!Number.isSafeInteger(Number(guests))||food.length>250))return reply('Enter a positive whole number of guests and check your food preferences.',422);
 if(isWedding && (weddingEvents.length>200 || (meals && !weddingMeals.includes(meals))))return reply('Please check your wedding event and meal details.',422);
 const cateringDetails=[...(isFood?[`Guests: ${guests}`,`Food preferences: ${food||'Not specified'}`]:[]),...(isWedding?[`Wedding events: ${weddingEvents||'Not specified'}`,`Meal arrangements: ${meals||'Not specified'}`]:[])];
 const key=process.env.RESEND_API_KEY||import.meta.env.RESEND_API_KEY;
 const from=process.env.ENQUIRY_FROM_EMAIL||import.meta.env.ENQUIRY_FROM_EMAIL;
 if(!key||!from||!business.email)return reply('Online enquiries are not available yet. Please use a listed contact option if available.',503);
 try{const result=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},signal:AbortSignal.timeout(9000),body:JSON.stringify({from,to:[business.email],reply_to:email,subject:`Appointment enquiry: ${service}`,text:`Name: ${name}\nMobile: ${phone}\nEmail: ${email}\nService: ${service}\nEvent date: ${date}\nLocation: ${location}\n${cateringDetails.length?cateringDetails.join('\n')+'\n':''}Additional requirements: ${notes||'None'}`})});if(!result.ok)return reply('The enquiry could not be sent. Please try again or use a listed contact option.',502);return reply('Your enquiry was sent. We’ll be in touch to discuss availability.',200);}catch{return reply('The enquiry could not be sent. Please try again or use a listed contact option.',502);}
};
