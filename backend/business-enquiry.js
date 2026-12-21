// Supabase Edge Function. No service credential is shipped to the website.
const originAllowed = new Set(["https://dookan.ca","https://www.dookan.ca"]);
const types = new Set(["export_to_canada","import_from_canada","supplier","distributor","partnership","quotation"]);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const staffRecipients=["riaz@dookan.ca","info@dookan.ca"];
const statuses=new Set(["new","reviewing","replied","closed"]);
const validRef=v=>typeof v==="string" && /^DK-[0-9a-f-]{36}$/i.test(v);
async function dispatch(rpc,mailKey,reference=null,messageId=null,kind=null){
  if(!mailKey)return false;
  const job=await rpc("claim_enquiry_email",{p_reference:reference,p_message_id:messageId,p_kind:kind});
  if(!job)return false;
  let success=false,error="provider outcome uncertain";
  try{
    const alert=job.kind==="new_enquiry";
    const to=alert?staffRecipients:[job.email];
    if(!alert && (!job.email || !job.body))throw new Error("missing recipient");
    const subject=alert?"New Dookan enquiry: "+job.reference:(job.locale==="fr"?"Réponse à votre demande — ":"Regarding your Dookan enquiry — ")+job.reference;
    const body=alert?"A new verified business enquiry has been received.\nReference: "+job.reference+"\nReview securely: https://dookan.ca/business-admin/":job.body+"\n\nDookan Inc.\nReference: "+job.reference;
    const sent=await fetch("https://api.smtp2go.com/v3/email/send",{method:"POST",headers:{"X-Smtp2go-Api-Key":mailKey,"Content-Type":"application/json"},body:JSON.stringify({sender:"Dookan Inc <info@dookan.ca>",to,subject,text_body:body}),signal:AbortSignal.timeout(12000)});
    const result=await sent.json();
    success=sent.ok && result.data?.succeeded===to.length && result.data?.failed===0;
    error=success?null:sent.ok?"Provider did not accept every recipient; inspect SMTP2GO activity before resending":"Provider rejected request; inspect SMTP2GO activity";
  }catch{/* Do not retry an uncertain delivery automatically. */}
  await rpc("finish_enquiry_email",{p_id:job.id,p_success:success,p_error:error});
  return true;
}
Deno.serve(async (req) => {
  const origin = req.headers.get("Origin") || "";
  const headers = {"Content-Type":"application/json","Cache-Control":"no-store","Vary":"Origin",
    "Access-Control-Allow-Headers":"authorization, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
  if (originAllowed.has(origin)) headers["Access-Control-Allow-Origin"] = origin;
  const reply = (status, data) => new Response(JSON.stringify(data),{status,headers});
  if (origin && !originAllowed.has(origin)) return reply(403,{error:"origin"});
  if (req.method==="OPTIONS") return new Response(null,{status:204,headers});
  if (req.method!=="POST") return reply(405,{error:"method"});
  const auth = req.headers.get("Authorization") || "";
  if (!/^Bearer [A-Za-z0-9_.-]+$/.test(auth) || auth.length>8192) return reply(401,{error:"verify"});
  const base = Deno.env.get("SUPABASE_URL");
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!base || !service) return reply(503,{error:"unavailable"});
  try {
    // Auth server validates the access token; do not trust user IDs supplied by clients.
    const verified = await fetch(base+"/auth/v1/user",{headers:{apikey:service,Authorization:auth}});
    if (!verified.ok) return reply(401,{error:"verify"});
    const user = await verified.json();
    if (!user.id || !user.email || !user.email_confirmed_at || user.is_anonymous) return reply(403,{error:"verify"});
    if (!req.headers.get("content-type")?.startsWith("application/json")) return reply(415,{error:"invalid"});
    const reader = req.body?.getReader();
    if (!reader) return reply(400,{error:"invalid"});
    const chunks=[]; let size=0;
    while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>64000){await reader.cancel();return reply(413,{error:"invalid"});}chunks.push(value);}
    const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
    let d; try {d=JSON.parse(new TextDecoder().decode(bytes));} catch {return reply(400,{error:"invalid"});}
    if (!d || typeof d!=="object") return reply(400,{error:"invalid"});
    const serviceHeaders={apikey:service,Authorization:"Bearer "+service};
    const rpc=async(name,data)=>{
      const r=await fetch(base+"/rest/v1/rpc/"+name,{method:"POST",headers:{...serviceHeaders,"Content-Type":"application/json"},body:JSON.stringify(data)});
      if(!r.ok)throw new Error("database");
      if(r.status===204)return null;
      return await r.json();
    };
    const mailKey=Deno.env.get("SMTP2GO_API_KEY");
    const background=work=>{if(typeof EdgeRuntime!=="undefined")EdgeRuntime.waitUntil(work.catch(()=>{}));else void work.catch(()=>{});};
    if (typeof d.action==="string" && d.action.startsWith("admin_")) {
      const membership=await fetch(base+"/rest/v1/admin_users?select=user_id&user_id=eq."+encodeURIComponent(user.id),{headers:serviceHeaders});
      if(!membership.ok) return reply(503,{error:"unavailable"});
      const members=await membership.json();
      if(!Array.isArray(members)||members.length!==1) return reply(403,{error:"forbidden"});
      const get=async(path)=>{const r=await fetch(base+"/rest/v1/"+path,{headers:serviceHeaders});if(!r.ok)throw new Error("database");return r.json();};
      if(d.action==="admin_list"){
        const page=Number.isSafeInteger(d.page)&&d.page>=0&&d.page<=1000?d.page:0;
        const entries=await rpc("search_business_enquiries",{p_actor:user.id,p_page:page,p_status:statuses.has(d.status)?d.status:null,p_search:typeof d.search==="string"?d.search.trim().slice(0,120)||null:null});
        return reply(200,{entries:entries.slice(0,20),more:entries.length>20,mail_enabled:!!mailKey});
      }
      if(d.action==="admin_process_mail"){
        if(!mailKey)return reply(400,{error:"mail_disabled"});
        background((async()=>{for(let i=0;i<5;i++)if(!await dispatch(rpc,mailKey))break;})());
        return reply(200,{ok:true});
      }
      if(!validRef(d.reference))return reply(400,{error:"invalid"});
      if(d.action==="admin_detail"){
        const entries=await get("business_enquiries?select=*&reference=eq."+encodeURIComponent(d.reference));
        if(entries.length!==1)return reply(404,{error:"not_found"});
        const id=entries[0].id;
        const [messages,notes,mail,activity]=await Promise.all([
          get("enquiry_messages?select=id,body,created_at&enquiry_id=eq."+id+"&order=created_at.desc&limit=100"),
          get("enquiry_notes?select=id,body,created_at&enquiry_id=eq."+id+"&order=created_at.desc&limit=100"),
          get("notification_queue?select=id,kind,message_id,status,claimed_at,sent_at,last_error,created_at&enquiry_id=eq."+id+"&order=created_at.desc&limit=100"),
          get("enquiry_activity?select=id,action,created_at&enquiry_id=eq."+id+"&order=created_at.desc&limit=100")
        ]);
        return reply(200,{entry:entries[0],messages,notes,mail,activity,mail_enabled:!!mailKey});
      }
      const action={"admin_status":"status","admin_note":"note","admin_reply":"reply"}[d.action];
      if(!action)return reply(400,{error:"invalid"});
      if(action==="reply"&&!mailKey)return reply(400,{error:"mail_disabled"});
      if(action==="status"?!statuses.has(d.value):(!uuid.test(d.request_id??"")||typeof d.value!=="string"||d.value.trim().length<1||d.value.trim().length>10000))return reply(400,{error:"invalid"});
      const result=await fetch(base+"/rest/v1/rpc/manage_business_enquiry",{method:"POST",headers:{...serviceHeaders,"Content-Type":"application/json"},body:JSON.stringify({p_actor:user.id,p_reference:d.reference,p_action:action,p_value:d.value.trim(),p_request_id:action==="status"?null:d.request_id})});
      if(!result.ok){const e=await result.json();return reply(e.message==="reply_limit"?429:e.code==="22023"?400:503,{error:e.message==="reply_limit"?"limit":"invalid"});}
      if(action==="reply")background(dispatch(rpc,mailKey,d.reference,d.request_id,"staff_reply"));
      return reply(200,{ok:true});
    }
    if(d.action!==undefined)return reply(400,{error:"invalid"});
    const valid=(value,min,max)=>typeof value==="string" && value.trim().length>=min && value.trim().length<=max;
    if (!uuid.test(d.request_id??"") || !valid(d.full_name,2,120) || !valid(d.company_name,2,160) ||
        typeof d.country!=="string" || !/^[A-Z]{2}$/.test(d.country) || !types.has(d.enquiry_type) ||
        !valid(d.requirements,10,10000) || !["en","fr"].includes(d.locale) || d.privacy_accepted!==true)
      return reply(400,{error:"invalid"});
    const data={p_user_id:user.id,p_request_id:d.request_id,p_full_name:d.full_name.trim(),p_company_name:d.company_name.trim(),
      p_country:d.country,p_enquiry_type:d.enquiry_type,p_requirements:d.requirements.trim(),p_locale:d.locale,p_email:user.email};
    const saved=await fetch(base+"/rest/v1/rpc/submit_business_enquiry",{method:"POST",
      headers:{apikey:service,Authorization:"Bearer "+service,"Content-Type":"application/json"},body:JSON.stringify(data)});
    const result=await saved.json();
    if (!saved.ok) return reply(result.message==="enquiry_limit"?429:result.code==="22023"?400:503,{error:result.message==="enquiry_limit"?"limit":result.code==="22023"?"invalid":"unavailable"});
    if (typeof result.reference!=="string") return reply(503,{error:"unavailable"});
    if(mailKey)background(dispatch(rpc,mailKey,result.reference,null,"new_enquiry"));
    return reply(200,{reference:result.reference});
  } catch { return reply(503,{error:"unavailable"}); }
});
