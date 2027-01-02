import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { format } from 'node:util';

// Node 24 test process only. Substitute framework boundaries and all outbound I/O.
const stubs = new Map([
  ['server-only','export {}'],
  ['next/server','export const NextResponse = Response'],
  ['next/cache','export function revalidateTag() {}'],
  ['@/content/payment','export const bookingEmail="team@example.test",bookingUrl=()=>"mailto:team@example.test"']
]);
registerHooks({ resolve(id, context, next) {
  if (stubs.has(id)) return {shortCircuit:true,url:'data:text/javascript,'+encodeURIComponent(stubs.get(id))};
  if (id.startsWith('@/lib/')) return next(new URL('../'+id.slice(2)+'.ts',import.meta.url).href,context);
  if (['./email','./guard'].includes(id)) return next(id+'.ts',context);
  return next(id,context);
}});
const payload={name:'Synthetic Person',email:'sample@example.test',message:'Private sample message',source:'private-test-source'};
const req=()=>new Request('https://example.test/',{method:'POST',body:JSON.stringify(payload)});
const contact=await import('../app/api/contact/route.ts');
const waitlist=await import('../app/api/waitlist/route.ts');
const {sendFounderAlert}=await import('../lib/notify.ts');
const {isRateLimited,parseJsonObject}=await import('../lib/guard.ts');
function fixture(t,settings={}){
  const original=process.env;
  process.env={NODE_ENV:'production',...settings};
  t.after(()=>{process.env=original});
  const logs=[];
  for(const key of ['error','warn','info','log'])t.mock.method(console,key,(...args)=>logs.push(format(...args)));
  t.mock.method(globalThis,'fetch',async()=>new Response('private-provider-detail',{status:500}));
  return ()=>{assert.ok(logs.length); for(const value of [...Object.values(payload),'private-provider-detail','synthetic-auth'])assert.ok(!logs.join(' ').includes(value),'private information in log')};
}
test('missing mail config preserves the contact fallback without logging content',async t=>{
  const clean=fixture(t);const res=await contact.POST(req());assert.equal(res.status,503);assert.equal((await res.json()).fallback,true);clean();
});
test('mail provider error keeps response private and fallback available',async t=>{
  const clean=fixture(t,{RESEND_API_KEY:'synthetic-auth'});const res=await contact.POST(req());assert.equal(res.status,502);assert.equal((await res.json()).fallback,true);clean();
});
test('unconfigured waitlist fails without logging participant data',async t=>{
  const clean=fixture(t);assert.equal((await waitlist.POST(req())).status,503);clean();
});
test('storage failures do not leak raw provider messages',async t=>{
  const clean=fixture(t,{SUPABASE_URL:'https://example.test',SUPABASE_SERVICE_ROLE_KEY:'synthetic-auth'});
  const res=await waitlist.POST(req());assert.equal(res.status,500);assert.doesNotMatch(await res.text(),/private-provider-detail/);clean();
});
test('network exceptions leave no raw data in notification logs',async t=>{
  const clean=fixture(t,{RESEND_API_KEY:'synthetic-auth'});
  globalThis.fetch.mock.mockImplementation(async()=>{throw new Error('private-provider-detail')});
  assert.equal((await sendFounderAlert({subject:payload.name,text:payload.message})).ok,false);clean();
});
test('successful contact and signup keep success responses',async t=>{
  fixture(t,{RESEND_API_KEY:'synthetic-auth',SUPABASE_URL:'https://example.test',SUPABASE_SERVICE_ROLE_KEY:'synthetic-auth'});
  globalThis.fetch.mock.mockImplementation(async()=>Response.json({founding:true,spots_left:8}));
  assert.equal((await contact.POST(req())).status,200);
  const r=await waitlist.POST(req());assert.equal(r.status,200);assert.equal((await r.json()).spotsLeft,8);
});
test('form validation and request limits remain in place',async()=>{
  assert.equal(await parseJsonObject(new Request('https://example.test/',{method:'POST',body:'[]'})),null);
  for(let i=0;i<5;i++)assert.equal(isRateLimited('synthetic:1'),false);
  assert.equal(isRateLimited('synthetic:1'),true);
  assert.equal(isRateLimited('synthetic:2'),false);
});
