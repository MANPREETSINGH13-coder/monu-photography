// Local operator tool. Run only by the studio's designated staff on the hosted database.
import {randomUUID} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {openStore} from './store.mjs';
import {messagePayload} from './cloud-events.mjs';

const [action,customer]=process.argv.slice(2);
const store=openStore(process.env.WHATSAPP_DATABASE_PATH);
try {
  const records=store.records();
  if (action==='list') {
    console.log(JSON.stringify(records.filter(r=>r.state?.step==='handoff' || r.leads.length)
      .map(r=>({customer,handoff:r.state?.step==='handoff',leads:r.leads.length})),null,2));
  } else {
    const record=records.find(r=>r.customer===customer);
    if (!record) throw new Error('Conversation not found.');
    if (action==='show') console.log(JSON.stringify(record,null,2));
    else if (action==='reply') {
      const text=readFileSync(0,'utf8').trim();
      if (record.state?.step!=='handoff' || !text || text.length>1000)
        throw new Error('A handoff and a reply of up to 1000 characters are required.');
      await store.transact(customer,r=>r.outbox.push({sourceMessageId:'staff-'+randomUUID(),
        createdAt:new Date().toISOString(),inboundTimestamp:r.lastInboundTimestamp,
        payload:messagePayload(customer,{text})}));
      console.log('Reply queued for the outbox worker.');
    } else if (action==='close') {
      await store.transact(customer,r=>{r.state={step:'cancelled',data:{}};r.handoffs.forEach(h=>h.status='Closed')});
      console.log('Handoff closed.');
    } else throw new Error('Use list, show, reply or close.');
  }
} finally { store.close() }
