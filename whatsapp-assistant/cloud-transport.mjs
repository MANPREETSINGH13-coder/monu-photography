// Server-side Cloud API sender. Nothing calls this automatically.
// A hosted outbox worker can call it after the owner approves activation.
import {readConfig} from './cloud-events.mjs';

export async function sendCloudMessage(payload, env=process.env, fetchImpl=fetch) {
  if (env.WHATSAPP_ENABLED!=='true') throw new Error('WhatsApp sending is inactive.');
  const config=readConfig(env);
  if (!config.phoneNumberId || !/^v\d+\.\d+$/.test(config.graphVersion) || !env.WHATSAPP_ACCESS_TOKEN)
    throw new Error('WhatsApp configuration is incomplete.');
  if (payload?.messaging_product!=='whatsapp' || !payload.to)
    throw new Error('Invalid message payload.');
  const url=`https://graph.facebook.com/${config.graphVersion}/${config.phoneNumberId}/messages`;
  const response=await fetchImpl(url,{method:'POST',headers:{
    'Content-Type':'application/json',Authorization:`Bearer ${env.WHATSAPP_ACCESS_TOKEN}`
  },body:JSON.stringify(payload),signal:AbortSignal.timeout(15000)});
  if (!response.ok) throw new Error(`WhatsApp delivery request failed (HTTP ${response.status}).`);
  const result=await response.json();
  const id=result.messages?.[0]?.id;
  if (!id) throw new Error('WhatsApp response did not include a message ID.');
  return id;
}
