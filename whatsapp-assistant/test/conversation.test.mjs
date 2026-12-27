import test from 'node:test';
import assert from 'node:assert/strict';
import {respond, BUSINESS_NUMBER} from '../conversation.mjs';
import {readConfig,readEvents,processMessage,messagePayload} from '../cloud-events.mjs';
const now=new Date('2026-12-27T10:00:00Z');
const advance=(s,x)=>respond(s,x,now);
test('complete, validate, edit and confirm',()=>{
 let r=advance(null,'Hi');
 assert.equal(r.state.step,'name');
 r=advance(r.state,'Test Client');
 assert.equal(r.reply.choices.length,9);
 assert.match(advance(r.state,'99').reply.text,/select/);
 r=advance(r.state,'1');
 assert.match(advance(r.state,'2026-02-30').reply.text,/valid date/);
 assert.match(advance(r.state,'2020-01-01').reply.text,/valid date/);
 for(const x of ['2027-05-20','Test venue','1, 6','skip','skip','+91 97935 18065','skip']) r=advance(r.state,x);
 assert.equal(r.state.step,'summary');
 r=advance(r.state,'edit');r=advance(r.state,'4');r=advance(r.state,'Updated venue');
 assert.equal(r.state.data.location,'Updated venue');
 r=advance(r.state,'confirm');assert.equal(r.completed,true);assert.equal(r.state.step,'complete');
});
test('commands and invalid contact',()=>{
 let r=advance(null,'hi');
 r=advance(r.state,'human');assert.equal(r.handoff,true);
 assert.equal(advance(r.state,'hello').reply,null);
 r=advance(r.state,'restart');assert.equal(r.state.step,'name');
 r=advance(r.state,'cancel');assert.equal(r.state.step,'cancelled');
 assert.match(advance({step:'phone',data:{}},'abc').reply.text,/valid contact/);
});
test('only configured business events are accepted',()=>{
 const cfg=readConfig({WHATSAPP_PHONE_NUMBER_ID:'test-id'});
 assert.equal(cfg.businessNumber,BUSINESS_NUMBER);
 assert.throws(()=>readConfig({WHATSAPP_BUSINESS_NUMBER:'different'}));
 const body={object:'whatsapp_business_account',entry:[{changes:[{field:'messages',value:{
 metadata:{phone_number_id:'test-id',display_phone_number:BUSINESS_NUMBER},
 messages:[{id:'m1',from:'customer-id',type:'interactive',interactive:{list_reply:{id:'1'}}}],
 statuses:[{id:'out1',status:'delivered'}]}}]}]};
 assert.equal(readEvents(body,cfg)[0].text,'1');
 assert.equal(readEvents(body,{phoneNumberId:'other'}).length,0);
 body.entry[0].changes[0].value.metadata.display_phone_number='different';
 assert.equal(readEvents(body,cfg).length,0);
 assert.equal(messagePayload('customer-id',{text:'Select',choices:['Wedding','Other']}).type,'interactive');
});
test('duplicate events do not duplicate replies or leads',async()=>{
 const records=new Map();
 const store={async transact(key,fn){if(!records.has(key))records.set(key,{state:null,processed:[],outbox:[],leads:[],handoffs:[]});return fn(records.get(key))}};
 const event={kind:'message',id:'m1',customer:'customer-id',text:'hello'};
 await processMessage(event,store,now);
 assert.equal((await processMessage(event,store,now)).duplicate,true);
 assert.equal(records.get('customer-id').outbox.length,1);
});

test('Cloud sender stays inactive by default and supports an injected test transport',async()=>{
 const {sendCloudMessage}=await import('../cloud-transport.mjs');
 const payload=messagePayload('customer-id',{text:'Test reply'});
 await assert.rejects(()=>sendCloudMessage(payload,{}),/inactive/);
 let request;
 const result=await sendCloudMessage(payload,{
  WHATSAPP_ENABLED:'true',WHATSAPP_PHONE_NUMBER_ID:'test-id',
  WHATSAPP_GRAPH_VERSION:'v1.0',WHATSAPP_ACCESS_TOKEN:'test-only'
 },async (url,options)=>{request={url,options};return {ok:true,json:async()=>({messages:[{id:'test-message'}]})}});
 assert.equal(result,'test-message');
 assert.equal(request.url,'https://graph.facebook.com/v1.0/test-id/messages');
 assert.equal(JSON.parse(request.options.body).to,'customer-id');
});

test('durable store and outbox survive reopening',async()=>{
 const {mkdtempSync,rmSync}=await import('node:fs');
 const {tmpdir}=await import('node:os');
 const {join}=await import('node:path');
 const {openStore}=await import('../store.mjs');
 const {flushOutbox}=await import('../outbox.mjs');
 const dir=mkdtempSync(join(tmpdir(),'monu-test-'));
 const file=join(dir,'test.sqlite');
 let store=openStore(file);
 try {
  const event={kind:'message',id:'in-1',customer:'customer-id',text:'hello'};
  await processMessage(event,store,now);
  store.close();store=openStore(file);
  assert.equal((await processMessage(event,store,now)).duplicate,true);
  assert.deepEqual(await flushOutbox(store,async()=> 'out-1',now),{sent:1,review:0});
  assert.deepEqual(await flushOutbox(store,async()=>{throw Error()},now),{sent:0,review:0});
  await processMessage({...event,id:'in-2',text:'human'},store,now);
  await processMessage({...event,id:'in-3',text:'hello'},store,now);
  assert.equal(store.records()[0].handoffs.length,1);
 } finally {store.close();rmSync(dir,{recursive:true,force:true})}
});

test('webhook routing records status and holds expired replies for review',async()=>{
 const {openStore}=await import('../store.mjs');
 const {flushOutbox}=await import('../outbox.mjs');
 const {handleAcceptedWebhook}=await import('../webhook-events.mjs');
 const store=openStore(':memory:');
 try {
  const cfg=readConfig({WHATSAPP_PHONE_NUMBER_ID:'business-id'});
  const value={metadata:{phone_number_id:'business-id',display_phone_number:BUSINESS_NUMBER},
    messages:[{id:'in-1',from:'customer-id',type:'text',text:{body:'Hi'},timestamp:String(now.getTime()/1000)}]};
  const body={object:'whatsapp_business_account',entry:[{changes:[{field:'messages',value}]}]};
  assert.equal((await handleAcceptedWebhook(body,cfg,store,now)).messages,1);
  assert.equal((await handleAcceptedWebhook(body,cfg,store,now)).duplicates,1);
  assert.deepEqual(await flushOutbox(store,async()=> 'out-1',now),{sent:1,review:0});
  delete value.messages;value.statuses=[{id:'out-1',status:'delivered',timestamp:'123'}];
  await handleAcceptedWebhook(body,cfg,store,now);
  assert.equal(store.records()[0].outbox[0].deliveryStatus,'delivered');
  await processMessage({kind:'message',id:'in-2',customer:'customer-id',text:'Test Client'},store,now);
  assert.deepEqual(await flushOutbox(store,async()=>{throw Error('must not send')},new Date(now.getTime()+86400001)),{sent:0,review:1});
 } finally {store.close()}
});
