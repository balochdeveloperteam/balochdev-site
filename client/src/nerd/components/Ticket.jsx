import { useState } from 'react';
export default function Ticket({value}){
  const [label,set]=useState('Copy number');
  if(typeof value!=='string'||!/^BD-[A-F0-9]{8,32}$/.test(value))return null;
  const receipt=['BalochDev · Project enquiry',value,'Received '+new Date().toISOString().slice(0,10)+' UTC','No payment taken. Quote this number in any follow-up.','hello@balochdev.com'].join('\n');
  return <section className="v15 v-ticket" role="status">
    <small>Your ticket number</small><h3>{value}</h3>
    <p>Save this number for follow-up. No payment was taken.</p>
    <div className="v-links"><button type="button" className="v-link" onClick={async()=>{
      try{await navigator.clipboard.writeText(value);set('Copied ✓')}catch{set('Select the number above to copy')}
    }}>{label}</button><a download={value+'.txt'} href={'data:text/plain;charset=utf-8,'+encodeURIComponent(receipt)}>Download receipt ↓</a></div>
  </section>;
}
