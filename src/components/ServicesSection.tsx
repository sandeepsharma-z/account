import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, PieChart, Calculator, Building2, Scale, Briefcase } from "lucide-react";

const services = [
  { icon: Calculator, title: "Accounting & Bookkeeping", desc: "Accurate, real-time financial records that give you complete visibility into your business health.", tags: ["GST Filing","P&L Reports","Bank Reconciliation"], bg: "#0f1f40" },
  { icon: FileText,   title: "Tax Planning & Filing",    desc: "Strategic tax planning that legally minimizes your liability while ensuring full compliance.", tags: ["Income Tax","GST Returns","TDS Filing"],          bg: "#1a3a5c" },
  { icon: Scale,      title: "Audit & Assurance",        desc: "Independent, thorough audits that build trust with stakeholders and ensure accurate financials.", tags: ["Statutory Audit","Internal Audit","Tax Audit"],  bg: "#2d1a0a" },
  { icon: PieChart,   title: "Financial Advisory",       desc: "Data-driven financial insights to help you make confident decisions at every stage of growth.", tags: ["Budgeting","Forecasting","Cash Flow"],            bg: "#0a2d1a" },
  { icon: Building2,  title: "Company Registration",     desc: "End-to-end support for setting up your business — from structure selection to registrations.", tags: ["Pvt. Ltd.","LLP","Partnership"],                  bg: "#1a0a2d" },
  { icon: Briefcase,  title: "Business Consulting",      desc: "Strategic advisory to identify growth opportunities, optimize costs, and build financial systems.", tags: ["Strategy","Cost Audit","MIS Reports"],           bg: "#2d0a1a" },
];

const Card = ({ s, i }: { s: typeof services[0]; i: number }) => {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*.08 }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? "#c9a84c" : s.bg,
        padding:"2rem", position:"relative", overflow:"hidden", cursor:"pointer",
        transform: hov ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hov ? "0 24px 60px rgba(201,168,76,.25)" : "none",
        transition:"all .4s cubic-bezier(.4,0,.2,1)"
      }}>
      {/* Big number bg */}
      <span style={{ fontFamily:"Playfair Display,serif", position:"absolute", top:"1rem", right:"1.25rem", fontSize:"4rem", fontWeight:700, color: hov ? "rgba(0,0,0,.08)" : "rgba(255,255,255,.04)", userSelect:"none", lineHeight:1, transition:"color .4s" }}>
        {String(i+1).padStart(2,"0")}
      </span>
      {/* Icon box */}
      <div style={{ width:"3rem", height:"3rem", border:`1px solid ${hov ? "rgba(10,22,40,.3)" : "rgba(201,168,76,.4)"}`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:"1.5rem", transition:"border-color .4s" }}>
        <s.icon size={20} color={hov ? "#0a1628" : "#c9a84c"} strokeWidth={1.5} style={{ transition:"color .4s" }} />
      </div>
      <h3 style={{ fontFamily:"Playfair Display,serif", fontSize:"1.2rem", color: hov ? "#0a1628" : "#fff", marginBottom:".75rem", fontWeight:500, transition:"color .4s" }}>{s.title}</h3>
      <p style={{ color: hov ? "rgba(10,22,40,.7)" : "rgba(255,255,255,.45)", fontSize:".85rem", lineHeight:1.7, marginBottom:"1.25rem", fontWeight:300, transition:"color .4s" }}>{s.desc}</p>
      <div style={{ display:"flex", flexWrap:"wrap", gap:".4rem", marginBottom:"1.5rem" }}>
        {s.tags.map(t => (
          <span key={t} style={{ fontSize:".6rem", letterSpacing:".12em", textTransform:"uppercase", color: hov ? "rgba(10,22,40,.6)" : "rgba(201,168,76,.7)", border:`1px solid ${hov ? "rgba(10,22,40,.2)" : "rgba(201,168,76,.2)"}`, padding:".2rem .5rem", transition:"all .4s" }}>{t}</span>
        ))}
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:".4rem", fontSize:".65rem", letterSpacing:".15em", textTransform:"uppercase", color: hov ? "#0a1628" : "rgba(255,255,255,.3)", transition:"color .4s" }}>
        Learn More <ArrowUpRight size={11} />
      </div>
      {/* Bottom gold line — replaced by full bg on hover */}
      <div style={{ position:"absolute", bottom:0, left:0, height:"2px", width: hov ? "0" : "0", background:"#c9a84c" }} />
    </motion.div>
  );
};

const ServicesSection = () => (
  <section id="services" className="sec" style={{ background:"#f8f5f0" }}>
    <div className="wrap">
      <div style={{ display:"flex", flexWrap:"wrap", justifyContent:"space-between", alignItems:"flex-end", gap:"1.5rem", marginBottom:"3.5rem" }}>
        <div>
          <span className="lbl">What We Offer</span>
          <h2 className="hdg">Services Built for<br/>Business Success</h2>
        </div>
        <p style={{ color:"#64748b", fontWeight:300, fontSize:".9rem", lineHeight:1.7, maxWidth:"22rem" }}>
          Comprehensive financial services tailored to startups, SMEs, and established enterprises.
        </p>
      </div>
      <div className="g3">
        {services.map((s, i) => <Card key={s.title} s={s} i={i} />)}
      </div>
    </div>
  </section>
);

export default ServicesSection;
