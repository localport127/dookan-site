const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs");
function setup(responses){
 let handle,calls=[];
 const context={Deno:{env:{get:k=>k==="SUPABASE_URL"?"https://db.example":"service-key"},serve:f=>handle=f},fetch:async(url,opts)=>{calls.push([url,opts]);return responses.shift()||new Response("{}",{status:500});},Response,Uint8Array,TextDecoder,Set};
 vm.runInNewContext(fs.readFileSync(__dirname+"/business-enquiry.js","utf8"),context);
 return {handle,calls};
}
const auth=()=>Response.json({id:"verified-user",email:"verified@example.invalid",email_confirmed_at:"2026-12-21",is_anonymous:false});
const data={request_id:"7ae045a0-26fd-4e2f-8cff-9bc500c68d90",full_name:"Test A",company_name:"Test B",country:"CA",enquiry_type:"quotation",requirements:"An example requirement",locale:"en",privacy_accepted:true,user_id:"forged"};
function req(body=data,origin="https://dookan.ca",authorization="Bearer fake.token"){return new Request("https://db.example",{method:"POST",headers:{Origin:origin,Authorization:authorization,"Content-Type":"application/json"},body:JSON.stringify(body)});}
test("missing authorization rejected without database call",async()=>{const {handle,calls}=setup([]);assert.equal((await handle(req(data,"https://dookan.ca",""))).status,401);assert.equal(calls.length,0)});
test("invalid origin rejected",async()=>{const {handle,calls}=setup([]);assert.equal((await handle(req(data,"https://evil.example"))).status,403);assert.equal(calls.length,0)});
test("unverified email rejected",async()=>{const {handle,calls}=setup([Response.json({id:"x",email:"x@example.invalid"})]);assert.equal((await handle(req())).status,403);assert.equal(calls.length,1)});
test("consent required",async()=>{const {handle,calls}=setup([auth()]);assert.equal((await handle(req({...data,privacy_accepted:false}))).status,400);assert.equal(calls.length,1)});
test("submission only uses verified user identity",async()=>{const {handle,calls}=setup([auth(),Response.json({reference:"DK-example"})]);const response=await handle(req());assert.equal(response.status,200);assert.equal((await response.json()).reference,"DK-example");const posted=JSON.parse(calls[1][1].body);assert.equal(posted.p_user_id,"verified-user");assert.equal(posted.p_email,"verified@example.invalid")});
test("admin membership is enforced",async()=>{const {handle,calls}=setup([auth(),Response.json([])]);assert.equal((await handle(req({action:"admin_list"}))).status,403);assert.equal(calls.length,2)});
test("authorized admin can read inbox",async()=>{const {handle,calls}=setup([auth(),Response.json([{user_id:"verified-user"}]),Response.json([{reference:"DK-example"}])]);const response=await handle(req({action:"admin_list",page:0}));assert.equal(response.status,200);assert.equal((await response.json()).entries.length,1);assert.equal(calls.length,3)});
test("rate limit returns 429",async()=>{const {handle}=setup([auth(),Response.json({message:"enquiry_limit"},{status:400})]);assert.equal((await handle(req())).status,429)});
