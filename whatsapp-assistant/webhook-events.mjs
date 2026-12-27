// Business event handler for a provider-verified webhook delivery.
// The hosting adapter is responsible for receiving and accepting the HTTP request.
import {readEvents,processMessage} from './cloud-events.mjs';

export async function handleAcceptedWebhook(payload, config, store, now=new Date()) {
  const result={messages:0,duplicates:0,statuses:0};
  for (const event of readEvents(payload,config)) {
    if (event.kind==='message') {
      const outcome=await processMessage(event,store,now);
      if (outcome.duplicate) result.duplicates++; else result.messages++;
    } else if (event.kind==='status') {
      for (const record of store.records()) {
        if (!record.outbox.some(x=>x.sentId===event.id)) continue;
        await store.transact(record.customer,r=>{
          const item=r.outbox.find(x=>x.sentId===event.id);
          item.deliveryStatus=event.status;
          item.statusTimestamp=event.timestamp;
        });
      }
      result.statuses++;
    }
  }
  return result;
}
