// Supabase Edge Function. No service credential is shipped to the website.
const originAllowed = new Set(["https://dookan.ca","https://www.dookan.ca"]);
const types = new Set(["export_to_canada","import_from_canada","supplier","distributor","partnership","quotation"]);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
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
    if (d.action==="admin_list") {
      const serviceHeaders={apikey:service,Authorization:"Bearer "+service};
      const membership=await fetch(base+"/rest/v1/admin_users?select=user_id&user_id=eq."+encodeURIComponent(user.id),{headers:serviceHeaders});
      if(!membership.ok) return reply(503,{error:"unavailable"});
      const members=await membership.json();
      if(!Array.isArray(members)||members.length!==1) return reply(403,{error:"forbidden"});
      const page=Number.isSafeInteger(d.page)&&d.page>=0&&d.page<=1000?d.page:0;
      const inbox=await fetch(base+"/rest/v1/business_enquiries?select=reference,contact_email,contact_name,company_name,country,enquiry_type,requirements,status,created_at&order=created_at.desc,id.desc&limit=21&offset="+(page*20),{headers:serviceHeaders});
      if(!inbox.ok)return reply(503,{error:"unavailable"});
      const entries=await inbox.json();
      return reply(200,{entries:entries.slice(0,20),more:entries.length>20});
    }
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
    return reply(200,{reference:result.reference});
  } catch { return reply(503,{error:"unavailable"}); }
});
