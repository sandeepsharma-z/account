import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, MapPin, Clock } from "lucide-react";

const CtaSection = () => (
  <section id="contact" className="sec" style={{ background:"#0a1628", position:"relative", overflow:"hidden" }}>
    <motion.div animate={{ opacity:[.04,.08,.04] }} transition={{ duration:5, repeat:Infinity }}
      style={{ position:"absolute", inset:0, pointerEvents:"none", background:"radial-gradient(ellipse at 30% 50%, #c9a84c 0%, transparent 60%)" }} />
    <div className="wrap" style={{ position:"relative", zIndex:10 }}>
      <div className="g2-top">
        {/* Left */}
        <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}>
          <span className="lbl">Get In Touch</span>
          <h2 className="hdg-w" style={{ marginBottom:"1.25rem" }}>Ready to Transform<br/>Your <span style={{ color:"#c9a84c" }}>Finances?</span></h2>
          <p style={{ color:"rgba(255,255,255,.45)", fontWeight:300, lineHeight:1.8, marginBottom:"2.5rem", fontSize:".95rem" }}>
            Book a free 30-minute consultation with our senior CA. No commitment, no pressure — just clear answers to your financial questions.
          </p>
          <div style={{ display:"flex", flexDirection:"column", gap:"1.25rem", marginBottom:"2.5rem" }}>
            {[{icon:Phone,text:"+91 98765 43210"},{icon:Mail,text:"hello@ledgerelite.in"},{icon:MapPin,text:"Mumbai | Delhi | Bangalore"},{icon:Clock,text:"Mon–Sat: 9 AM – 7 PM"}].map(({icon:Icon,text})=>(
              <div key={text} style={{ display:"flex", alignItems:"center", gap:"1rem" }}>
                <div style={{ width:"2.5rem", height:"2.5rem", border:"1px solid rgba(201,168,76,.3)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <Icon size={15} color="#c9a84c" strokeWidth={1.5} />
                </div>
                <span style={{ color:"rgba(255,255,255,.55)", fontWeight:300, fontSize:".9rem" }}>{text}</span>
              </div>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"1.5rem", paddingTop:"2rem", borderTop:"1px solid rgba(255,255,255,.08)" }}>
            {[{value:"500+",label:"Clients"},{value:"₹500Cr",label:"Managed"},{value:"15+",label:"Years"}].map(s=>(
              <div key={s.label}>
                <p style={{ fontFamily:"Playfair Display,serif", fontSize:"1.5rem", fontWeight:600, color:"#c9a84c" }}>{s.value}</p>
                <p style={{ color:"rgba(255,255,255,.35)", fontSize:".62rem", letterSpacing:".15em", textTransform:"uppercase", marginTop:".25rem" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.div initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay:.15 }}
          style={{ background:"#fff", padding:"2.5rem" }}>
          <h3 style={{ fontFamily:"Playfair Display,serif", fontSize:"1.5rem", fontWeight:600, color:"#0a1628", marginBottom:".5rem" }}>Book Free Consultation</h3>
          <p style={{ color:"#64748b", fontSize:".875rem", marginBottom:"2rem" }}>Our CA will call you within 2 business hours.</p>
          <form style={{ display:"flex", flexDirection:"column", gap:"1rem" }} onSubmit={e=>e.preventDefault()}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem" }}>
              {["First Name","Last Name"].map(label=>(
                <div key={label}>
                  <label style={{ fontSize:".62rem", letterSpacing:".15em", textTransform:"uppercase", color:"rgba(10,22,40,.4)", display:"block", marginBottom:".4rem" }}>{label}</label>
                  <input type="text" placeholder={label==="First Name"?"Rajesh":"Mehta"}
                    style={{ width:"100%", border:"1px solid #e5e7eb", color:"#0a1628", fontSize:".875rem", padding:".7rem 1rem", outline:"none" }}
                    onFocus={e=>e.target.style.borderColor="#c9a84c"} onBlur={e=>e.target.style.borderColor="#e5e7eb"} />
                </div>
              ))}
            </div>
            {[{label:"Email",type:"email",ph:"rajesh@company.com"},{label:"Phone",type:"tel",ph:"+91 00000 00000"}].map(f=>(
              <div key={f.label}>
                <label style={{ fontSize:".62rem", letterSpacing:".15em", textTransform:"uppercase", color:"rgba(10,22,40,.4)", display:"block", marginBottom:".4rem" }}>{f.label}</label>
                <input type={f.type} placeholder={f.ph}
                  style={{ width:"100%", border:"1px solid #e5e7eb", color:"#0a1628", fontSize:".875rem", padding:".7rem 1rem", outline:"none" }}
                  onFocus={e=>e.target.style.borderColor="#c9a84c"} onBlur={e=>e.target.style.borderColor="#e5e7eb"} />
              </div>
            ))}
            <div>
              <label style={{ fontSize:".62rem", letterSpacing:".15em", textTransform:"uppercase", color:"rgba(10,22,40,.4)", display:"block", marginBottom:".4rem" }}>Service Needed</label>
              <select style={{ width:"100%", border:"1px solid #e5e7eb", color:"#0a1628", fontSize:".875rem", padding:".7rem 1rem", outline:"none", background:"#fff" }}>
                <option value="">Select a service...</option>
                {["Accounting & Bookkeeping","Tax Planning & Filing","Audit & Assurance","Financial Advisory","Company Registration","Business Consulting"].map(o=><option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize:".62rem", letterSpacing:".15em", textTransform:"uppercase", color:"rgba(10,22,40,.4)", display:"block", marginBottom:".4rem" }}>Message</label>
              <textarea rows={3} placeholder="Brief description of your requirements..."
                style={{ width:"100%", border:"1px solid #e5e7eb", color:"#0a1628", fontSize:".875rem", padding:".7rem 1rem", outline:"none", resize:"none" }}
                onFocus={e=>e.target.style.borderColor="#c9a84c"} onBlur={e=>e.target.style.borderColor="#e5e7eb"} />
            </div>
            <button type="submit" className="btn-gold" style={{ justifyContent:"center", padding:"1rem" }}>
              Book Free Consultation <ArrowUpRight size={14} />
            </button>
            <p style={{ textAlign:"center", fontSize:".75rem", color:"#64748b" }}>✓ No spam. Your data is 100% secure.</p>
          </form>
        </motion.div>
      </div>
    </div>
  </section>
);

export default CtaSection;
