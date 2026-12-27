// Cloud API data adapter only. This module does not open a listener or send messages.
// Call only after the hosting integration has accepted the provider event.
import {BUSINESS_NUMBER, respond} from './conversation.mjs';

export function readConfig(env=process.env) {
  if (env.WHATSAPP_BUSINESS_NUMBER && env.WHATSAPP_BUSINESS_NUMBER.replace(/\D/g,'')!==BUSINESS_NUMBER)
    throw new Error('Only the Monu Photography business number is permitted.');
  return {businessNumber:BUSINESS_NUMBER, phoneNumberId:env.WHATSAPP_PHONE_NUMBER_ID || '',
    wabaId:env.WHATSAPP_WABA_ID || '', graphVersion:env.WHATSAPP_GRAPH_VERSION || ''};
}

export function readEvents(payload, config) {
  if (!config.phoneNumberId || payload?.object!=='whatsapp_business_account') return [];
  const events=[];
  for (const entry of payload.entry ?? []) for (const change of entry.changes ?? []) {
    if (config.wabaId && entry.id!==config.wabaId) continue;
    const v=change.value;
    if (change.field!=='messages' || v?.metadata?.phone_number_id!==config.phoneNumberId) continue;
    if (v.metadata.display_phone_number && v.metadata.display_phone_number.replace(/\D/g,'')!==BUSINESS_NUMBER) continue;
    for (const m of v.messages ?? []) {
      if (!m.id || !m.from) continue;
      const text=m.type==='text' ? m.text?.body :
        m.type==='interactive' ? (m.interactive?.list_reply?.id ?? m.interactive?.button_reply?.id) :
        m.type==='button' ? m.button?.payload : undefined;
      events.push({kind:'message', id:m.id, customer:m.from, timestamp:m.timestamp, text:typeof text==='string'?text:null});
    }
    for (const status of v.statuses ?? []) if (status.id)
      events.push({kind:'status', id:status.id, status:status.status, timestamp:status.timestamp});
  }
  return events;
}

export function messagePayload(customer, reply) {
  if (!reply) return null;
  const common={messaging_product:'whatsapp',recipient_type:'individual',to:customer};
  if (reply.choices?.length && reply.choices.length<=10 && reply.choices.every(x=>x.length<=24)) {
    return {...common,type:'interactive',interactive:{type:'list',body:{text:reply.text},
      action:{button:'Select',sections:[{title:'Options',rows:reply.choices.map((title,i)=>({id:String(i+1),title}))}]}}};
  }
  return {...common,type:'text',text:{body:reply.text}};
}

// store.transact must atomically persist the state, processed IDs, lead and outbox.
// The caller supplies a durable implementation and delivers the outbox separately.
export async function processMessage(event, store, now=new Date()) {
  if (event.kind!=='message') return {ignored:true};
  return store.transact(event.customer, record=>{
    if (record.processed.includes(event.id)) return {duplicate:true};
    record.history ??= [];
    record.history.push({id:event.id,text:event.text ?? '[Unsupported message]',timestamp:event.timestamp || now.toISOString()});
    record.history=record.history.slice(-100);
    record.lastInboundTimestamp=event.timestamp || String(Math.floor(now.getTime()/1000));
    const wasHandoff=record.state?.step==='handoff';
    let result;
    if (event.text===null && wasHandoff) result={state:record.state,reply:null};
    else if (event.text===null) result={state:record.state,reply:{text:'Please reply with text, or HUMAN for the studio team.'}};
    else result=respond(record.state,event.text,now);
    record.state=result.state;
    record.processed.push(event.id);
    if (result.completed) record.leads.push({messageId:event.id,customer:event.customer,details:{...result.state.data},status:'New'});
    if (result.handoff && !wasHandoff) record.handoffs.push({messageId:event.id,customer:event.customer,status:'Awaiting staff'});
    const payload=messagePayload(event.customer,result.reply);
    if (payload) record.outbox.push({sourceMessageId:event.id,createdAt:now.toISOString(),inboundTimestamp:event.timestamp || null,payload});
    return {completed:!!result.completed,handoff:!!result.handoff};
  });
}
