// Transport-independent booking conversation. No messages are sent here.
export const BUSINESS_NUMBER = '919793518065';
export const EVENTS = ['Wedding', 'Pre-Wedding', 'Engagement', 'Ring Ceremony', 'Haldi', 'Mehendi', 'Sangeet', 'Birthday & Events', 'Other'];
export const SERVICES = ['Wedding Photography & Cinematography', 'Modeling & Portfolio', 'Baby', 'Maternity', 'Product', 'Pre-Wedding', 'Birthday & Events', 'Portrait & Family', 'Commercial Photography & Videography', 'Photo & Video Editing', 'Bridal & Candid Portraits', 'Destination Weddings', 'Drone Photography'];

const fields = ['name', 'event', 'date', 'location', 'services', 'package', 'budget', 'phone', 'requirements'];
const labels = {name:'Name', event:'Event type', date:'Event date', location:'Location', services:'Services', package:'Package preference', budget:'Budget', phone:'Contact number', requirements:'Additional requirements'};
const prompts = {
  name:'What is your name?',
  event:'Select your event type.',
  date:'What is the event date? Please use YYYY-MM-DD.',
  location:'What is the city and venue?',
  services:'Which services do you need? Reply with the numbers separated by commas.\n' + SERVICES.map((s,i)=>`${i+1}. ${s}`).join('\n'),
  package:'Do you have a package preference? Type it here, or reply SKIP to discuss with the studio.',
  budget:'What budget would you like to share? Reply SKIP if you prefer to discuss it.',
  phone:'What contact number should the studio use, including country code if applicable?',
  requirements:'Any additional requirements? Reply SKIP if there are none.'
};
function prompt(field) {
  return field === 'event' ? {text:prompts.event, choices:EVENTS} : {text:prompts[field]};
}
function todayInIndia(now) {
  return new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now)
    .reduce((a,p)=>(a[p.type]=p.value,a),{});
}
function validDate(value, now) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value+'T00:00:00Z');
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0,10)!==value) return false;
  const t=todayInIndia(now);
  return value >= `${t.year}-${t.month}-${t.day}`;
}
function choose(text, choices) {
  const n=Number(text);
  if (/^\d+$/.test(text) && n>=1 && n<=choices.length) return choices[n-1];
  return choices.find(x=>x.toLowerCase()===text.toLowerCase());
}
function validate(field, text, now) {
  if (!text || text.length>(field==='requirements'?600:300)) return {error:'Please enter a shorter, non-empty answer.'};
  if (field==='event') {
    const v=choose(text,EVENTS);
    return v ? {value:v} : {error:'Please select one of the listed event types.'};
  }
  if (field==='date') return validDate(text,now) ? {value:text} : {error:'Please enter a valid date today or later in YYYY-MM-DD format.'};
  if (field==='services') {
    const selected=text.split(',').map(x=>choose(x.trim(),SERVICES));
    return selected.length && selected.every(Boolean) ? {value:[...new Set(selected)].join(', ')} : {error:'Please select service numbers from the list, separated by commas.'};
  }
  if (field==='phone') {
    const phone=text.replace(/[\s()-]/g,'');
    return /^\+?\d{7,15}$/.test(phone) ? {value:phone} : {error:'Please enter a valid contact number with country code if applicable.'};
  }
  if (['package','budget','requirements'].includes(field) && /^skip$/i.test(text)) return {value:'Not specified'};
  return {value:text};
}
function summary(data) {
  return {text:'Please review your enquiry.\n'+fields.map(k=>`${labels[k]}: ${data[k] ?? 'Not specified'}`).join('\n')+'\nReply CONFIRM, EDIT or RESTART.', choices:['Confirm','Edit','Restart']};
}
export function respond(previous, input, now=new Date()) {
  const text=String(input ?? '').trim();
  const command=text.toLowerCase();
  if (['restart','start over'].includes(command)) return {state:{step:'name',data:{}},reply:{text:'Starting again. '+prompts.name}};
  if (['human','agent','help','handoff'].includes(command)) return {state:{step:'handoff',data:previous?.data ?? {}},reply:{text:'Your conversation has been marked for the studio team. Please wait for a person to reply.'},handoff:true};
  if (['cancel','stop'].includes(command)) return {state:{step:'cancelled',data:{}},reply:{text:'Enquiry cancelled. Reply RESTART to begin again.'}};
  if (previous?.step==='handoff') return {state:previous,reply:null,handoff:true};
  if (!previous || ['cancelled','complete'].includes(previous.step)) return {state:{step:'name',data:{}},reply:{text:'Welcome to Monu Photography & Event. We will use your answers to prepare an enquiry for the studio. Reply HUMAN for a person or STOP to cancel. '+prompts.name}};
  const state={step:previous.step,data:{...previous.data}};
  if (state.step==='summary') {
    if (command==='confirm' || command==='1') return {state:{...state,step:'complete'},reply:{text:'Your enquiry has been recorded for studio review. This is not a confirmed booking.'},completed:true};
    if (command==='edit' || command==='2') return {state:{...state,step:'edit'},reply:{text:'Which field should change?\n'+fields.map((k,i)=>`${i+1}. ${labels[k]}`).join('\n')}};
    if (command==='3') return respond(state,'restart',now);
    return {state,reply:summary(state.data)};
  }
  if (state.step==='edit') {
    const field=fields.find((k,i)=>String(i+1)===text || labels[k].toLowerCase()===command);
    return field ? {state:{...state,step:'edit:'+field},reply:prompt(field)} : {state,reply:{text:'Please reply with a field number from 1 to 9.'}};
  }
  const editing=state.step.startsWith('edit:');
  const field=editing ? state.step.slice(5) : state.step;
  if (!fields.includes(field)) throw new Error('Unknown conversation step');
  const result=validate(field,text,now);
  if (result.error) return {state,reply:{text:result.error+'\n'+prompts[field],...(field==='event'?{choices:EVENTS}:{})}};
  state.data[field]=result.value;
  const next=editing ? 'summary' : fields[fields.indexOf(field)+1] ?? 'summary';
  state.step=next;
  return {state,reply:next==='summary' ? summary(state.data) : prompt(next)};
}
