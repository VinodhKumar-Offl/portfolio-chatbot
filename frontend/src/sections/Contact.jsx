import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import useMotionPreference from '../components/useMotionPreference';
import { siteLinks } from '../siteLinks';

const serviceOptions=['Website design & development','Web application or dashboard','AI assistant or integration','Something else'];
const scriptURL='https://script.google.com/macros/s/AKfycbxb_mTZZAgmt2w8qkgLrsMAmGwVQg8C1t1CVVHU_XKiNjwLVLwp5M4hXmWBrus1y1G9/exec';

export default function Contact({service,onServiceChange}) {
  const [fields,setFields]=useState({name:'',email:'',message:''});
  const [errors,setErrors]=useState({});
  const [status,setStatus]=useState('');
  const [sending,setSending]=useState(false);
  const formRef=useRef(null);
  const sectionRef=useRef(null);
  const reduced=useMotionPreference();
  const {scrollYProgress}=useScroll({target:sectionRef,offset:['start 90%','end 55%']});
  const pathLength=useTransform(scrollYProgress,[0,.75],[0,1]);
  function update(field,value){setFields(previous=>({...previous,[field]:value}));setErrors(previous=>({...previous,[field]:''}));setStatus('');}
  async function submit(event){
    event.preventDefault();
    const next={};
    if(fields.name.trim().length<2)next.name='Please enter your name.';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))next.email='Please enter a valid email address.';
    if(fields.message.trim().length<10)next.message='Please add a little more detail (at least 10 characters).';
    setErrors(next);
    if(Object.keys(next).length){formRef.current.elements[Object.keys(next)[0]]?.focus();return;}
    setSending(true);setStatus('');
    const body=new FormData();
    body.append('name',fields.name.trim());body.append('email',fields.email.trim());
    body.append('message','Project: '+service+'\n\n'+fields.message.trim());
    try{
      const response=await fetch(scriptURL,{method:'POST',body});
      if(!response.ok)throw new Error('Unable to send');
      setStatus('Thanks for the details. Your message has been sent.');
      setFields({name:'',email:'',message:''});
    }catch{setStatus('Your message could not be sent. Please try again or email me directly.');}
    finally{setSending(false);}
  }
  return <section ref={sectionRef} className="studio-contact studio-section"><div className="studio-wrap contact-grid">
    <div className="contact-intro" data-reveal="up"><span className="studio-kicker">06 / PROJECT ENQUIRIES</span><h2>Tell me about<br/><em>your project.</em></h2><p>A few lines about the users, features and timing are enough to start. Use the form or email me directly.</p><a className="studio-email" href={'mailto:'+siteLinks.email} title={siteLinks.email}>Email me directly<span>↗</span></a><div className="contact-other"><span>OTHER LINKS</span><a href={siteLinks.topmate} target="_blank" rel="noopener noreferrer">Book career guidance on Topmate <b>↗</b></a><a href={siteLinks.udemy} target="_blank" rel="noopener noreferrer">Find a course on Udemy <b>↗</b></a></div><svg className="contact-trail" viewBox="0 0 460 125" aria-hidden="true"><path className="trail-guide" d="M4 90C100 10 175 120 245 70S335 4 445 35M429 18L447 35L424 44"/><motion.path d="M4 90C100 10 175 120 245 70S335 4 445 35M429 18L447 35L424 44" style={{pathLength:reduced?1:pathLength}}/></svg></div>
    <motion.form ref={formRef} onSubmit={submit} className="studio-contact-form" noValidate initial={reduced?false:{opacity:0,y:65,rotateX:8}} whileInView={{opacity:1,y:0,rotateX:0}} viewport={{once:true,amount:.15}} transition={{duration:reduced?0:.8}} style={reduced?undefined:{transformPerspective:1000}}>
      <label><span>I’m looking for</span><select name="service" value={service} onChange={event=>onServiceChange(event.target.value)}>{serviceOptions.map(option=><option key={option}>{option}</option>)}</select></label>
      <div className="contact-fields">{['name','email'].map(field=><label key={field}><span id={field+'-label'}>{field==='name'?'Your name':'Email address'}</span><input aria-labelledby={field+'-label'} name={field} type={field==='email'?'email':'text'} autoComplete={field} required value={fields[field]} placeholder={field==='name'?'What should I call you?':'you@company.com'} onChange={event=>update(field,event.target.value)} aria-invalid={Boolean(errors[field])} aria-describedby={errors[field]?field+'-error':undefined}/>{errors[field]&&<small className="form-error" id={field+'-error'}>{errors[field]}</small>}</label>)}</div>
      <label><span id="message-label">A little about your project</span><textarea aria-labelledby="message-label" name="message" rows={4} required value={fields.message} placeholder="The idea, the goal, and any timing you have in mind…" onChange={event=>update('message',event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message?'message-error':undefined}/>{errors.message&&<small className="form-error" id="message-error">{errors.message}</small>}</label>
      <button className="studio-button" type="submit" disabled={sending}>{sending?'Sending your message…':'Send project enquiry'}<span>↗</span></button>
      {status&&<p className="contact-status" role="status">{status}</p>}
    </motion.form>

  </div></section>;
}
