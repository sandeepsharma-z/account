import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const points = [
  "Certified Chartered Accountants with 15+ years experience",
  "Serving 500+ clients across India and internationally",
  "Dedicated relationship manager for every client",
  "Real-time financial reporting and dashboards",
  "Proactive tax-saving strategies, not just compliance",
];

const AboutSection = () => (
  <section id="about" className="sec" style={{ background:"#fff" }}>
    <div className="wrap">
      <div className="g2">
        {/* Image */}
        <motion.div initial={{ opacity:0, x:-40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:.8 }}
          style={{ position:"relative" }}>
          <div style={{ position:"relative" }}>
            <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80" alt="Our team"
              style={{ width:"100%", aspectRatio:"4/5", objectFit:"cover" }} />
            <div style={{ position:"absolute", bottom:"-1.25rem", right:"-1.25rem", border:"2px solid rgba(201,168,76,.25)", width:"100%", height:"100%", zIndex:-1 }} />
          </div>
          <motion.div animate={{ y:[0,-8,0] }} transition={{ duration:4, repeat:Infinity, ease:"easeInOut" }}
            style={{ position:"absolute", bottom:"-2rem", left:"-1rem", background:"#0a1628", padding:"1.25rem 1.5rem", zIndex:20, boxShadow:"0 25px 50px rgba(0,0,0,.3)" }}>
            <p style={{ fontFamily:"Playfair Display,serif", fontSize:"2rem", fontWeight:600, color:"#c9a84c" }}>15+</p>
            <p style={{ color:"rgba(255,255,255,.5)", fontSize:".62rem", letterSpacing:".2em", textTransform:"uppercase", marginTop:".25rem" }}>Years Trusted</p>
          </motion.div>
          <motion.div animate={{ y:[0,6,0] }} transition={{ duration:3.5, repeat:Infinity, ease:"easeInOut", delay:1 }}
            style={{ position:"absolute", top:"-1.5rem", right:"-1rem", background:"#c9a84c", padding:"1rem 1.25rem", zIndex:20 }}>
            <p style={{ fontFamily:"Playfair Display,serif", fontSize:"1.75rem", fontWeight:700, color:"#0a1628" }}>500+</p>
            <p style={{ color:"rgba(10,22,40,.6)", fontSize:".62rem", letterSpacing:".2em", textTransform:"uppercase", marginTop:".2rem" }}>Businesses</p>
          </motion.div>
        </motion.div>

        {/* Content */}
        <motion.div initial={{ opacity:0, x:40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:.8, delay:.2 }}
          style={{ display:"flex", flexDirection:"column", gap:"1.25rem" }}>
          <span className="lbl">Who We Are</span>
          <h2 className="hdg">Your Trusted<br/><span style={{ color:"#c9a84c" }}>Financial Partner</span></h2>
          <p style={{ color:"#64748b", fontWeight:300, lineHeight:1.8, fontSize:".95rem" }}>
            LedgerElite is a premier chartered accounting firm dedicated to delivering excellence in financial management, tax optimization, and business advisory. We don't just crunch numbers — we build financial strategies that drive real growth.
          </p>
          <p style={{ color:"#64748b", fontWeight:300, lineHeight:1.8, fontSize:".95rem" }}>
            Founded by seasoned CAs with deep expertise across industries, our team combines technical rigor with personalized service.
          </p>
          <div style={{ display:"flex", flexDirection:"column", gap:".75rem", marginTop:".5rem" }}>
            {points.map((p, i) => (
              <motion.div key={i} initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay:.3+i*.08 }}
                style={{ display:"flex", alignItems:"flex-start", gap:".75rem" }}>
                <CheckCircle2 size={15} color="#c9a84c" style={{ marginTop:".15rem", flexShrink:0 }} strokeWidth={2} />
                <span style={{ fontSize:".875rem", color:"rgba(10,22,40,.75)", fontWeight:300 }}>{p}</span>
              </motion.div>
            ))}
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:"1rem", marginTop:".75rem" }}>
            <a href="#contact" className="btn-gold">Meet Our Team <ArrowUpRight size={14} /></a>
            <a href="#services" className="btn-outline">Our Services <ArrowUpRight size={14} /></a>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
