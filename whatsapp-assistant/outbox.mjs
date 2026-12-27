// Run with one worker per database. Failed or ambiguous sends require staff review.
export async function flushOutbox(store, send, now=new Date()) {
  let sent=0, review=0;
  for (const record of store.records()) for (const item of record.outbox) {
    if (item.sentId || item.review) continue;
    // Free-form replies outside the customer-service window need staff review.
    const received=item.inboundTimestamp ? Number(item.inboundTimestamp)*1000 : Date.parse(item.createdAt);
    if (!Number.isFinite(received) || now.getTime()-received>=24*60*60*1000) {
      await store.transact(record.customer,r=>{r.outbox.find(x=>x.sourceMessageId===item.sourceMessageId).review=true});
      review++; continue;
    }
    try {
      const id=await send(item.payload);
      await store.transact(record.customer, r=>{
        const current=r.outbox.find(x=>x.sourceMessageId===item.sourceMessageId);
        current.sentId=id;
      });
      sent++;
    } catch {
      await store.transact(record.customer, r=>{
        const current=r.outbox.find(x=>x.sourceMessageId===item.sourceMessageId);
        current.review=true;
      });
      review++;
    }
  }
  return {sent,review};
}
