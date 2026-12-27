// Explicitly started, single-process outbox worker. Never started by the website.
import {openStore} from './store.mjs';
import {flushOutbox} from './outbox.mjs';
import {sendCloudMessage} from './cloud-transport.mjs';

if (process.env.WHATSAPP_ENABLED!=='true') {
  console.error('WhatsApp sending is inactive.');
  process.exitCode=1;
} else {
  const store=openStore(process.env.WHATSAPP_DATABASE_PATH);
  let stopping=false;
  process.on('SIGINT',()=>{stopping=true});
  process.on('SIGTERM',()=>{stopping=true});
  try {
    while (!stopping) {
      await flushOutbox(store,payload=>sendCloudMessage(payload));
      if (!stopping) await new Promise(resolve=>setTimeout(resolve,2000));
    }
  } finally { store.close() }
}
