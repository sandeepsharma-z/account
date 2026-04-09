import { useState } from "react";
import { motion } from "framer-motion";
import { PhoneCall, ClipboardList, Cog, BarChart3 } from "lucide-react";

const steps = [
  { icon: PhoneCall,     number:"01", title:"Free Consultation", desc:"We begin with a no-obligation discovery call to understand your business, financial situation, pain points, and goals." },
  { icon: ClipboardList, number:"02", title:"Custom Strategy",   desc:"Our team designs a personalized financial plan — from accounting structure to tax optimization — tailored to your needs." },
  { icon: Cog,           number:"03", title:"Seamless Execution",desc:"We handle everything from setup to ongoing management with dedicated support, ensuring zero disruption." },
  { icon: BarChart3,     number:"04", title:"Grow & Optimize",   desc:"Regular reviews, real-time dashboards, and proactive advice keep your finances optimized as your business scales." },
];

const StepCard = ({ s, i }: { s: typeof steps[0]; i: number }) => {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*.15 }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        textAlign:"center",
        transform: hov ? "translateY(-8px)" : "translateY(0)",
        transition:"transform .4s cubic-bezier(.4,0,.2,1)",
      }}>
      {/* Circle icon */}
      <div style={{
        width:"5rem", height:"5rem", margin:"0 auto 1.5rem",
        border:`1px solid ${hov ? "#c9a84c" : "rgba(201,168,76,.3)"}`,
        borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center",
        background: hov ? "rgba(201,168,76,.1)" : "#0a1628",
        position:"relative", transition:"all .4s",
        boxShadow: hov ? "0 0 30px rgba(201,168,76,.2)" : "none"
      }}>
        <s.icon size={24} color="#c9a84c" strokeWidth={1.2} />
        <span style={{
          position:"absolute", top:"-.4rem", right:"-.4rem",
          width:"1.4rem", height:"1.4rem",
          background: hov ? "#c9a84c" : "rgba(201,168,76,.8)",
          color:"#0a1628", fontSize:".6rem", fontWeight:700,
          display:"flex", alignItems:"center", justifyContent:"center",
          transition:"background .4s"
        }}>{i+1}</span>
      </div>
      <h3 style={{ fontFamily:"Playfair Display,serif", fontSize:"1.15rem", color: hov ? "#fff" : "rgba(255,255,255,.85)", marginBottom:".75rem", fontWeight:500, transition:"color .3s" }}>{s.title}</h3>
      <p style={{ color: hov ? "rgba(255,255,255,.6)" : "rgba(255,255,255,.4)", fontWeight:300, fontSize:".875rem", lineHeight:1.7, transition:"color .3s" }}>{s.desc}</p>
    </motion.div>
  );
};

const ProcessSection = () => (
  <section id="process" className="sec" style={{ background:"#0a1628", position:"relative", overflow:"hidden" }}>
    <div style={{ position:"absolute", top:0, right:0, width:"24rem", height:"24rem", borderRadius:"50%", border:"1px solid rgba(255,255,255,.04)", transform:"translate(50%,-50%)" }} />
    <motion.div animate={{ opacity:[.03,.07,.03] }} transition={{ duration:5, repeat:Infinity }}
      style={{ position:"absolute", inset:0, pointerEvents:"none", background:"radial-gradient(ellipse at 70% 50%, #c9a84c 0%, transparent 60%)" }} />
    <div className="wrap" style={{ position:"relative", zIndex:10 }}>
      <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
        style={{ textAlign:"center", marginBottom:"4rem" }}>
        <span className="lbl">How It Works</span>
        <h2 className="hdg-w">Simple, Transparent Process</h2>
      </motion.div>
      <div className="g4">
        {steps.map((s, i) => <StepCard key={s.number} s={s} i={i} />)}
      </div>
    </div>
  </section>
);

export default ProcessSection;
