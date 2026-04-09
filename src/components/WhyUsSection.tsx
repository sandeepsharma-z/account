import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Zap, HeadphonesIcon, Globe, Lock, BarChart2, Briefcase } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "100% Compliance Guaranteed",
    short: "Never miss a deadline or face a penalty again.",
    detail: "We proactively track every statutory deadline — GST, TDS, ROC, Income Tax — and file on time, every time. Our compliance calendar ensures you're always ahead.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&q=80",
  },
  {
    icon: Zap,
    title: "Real-Time Financial Visibility",
    short: "Know your numbers anytime, from anywhere.",
    detail: "Live dashboards, monthly MIS reports, and instant access to P&L, cash flow, and balance sheet — so you always know exactly where your business stands.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated CA, Always Available",
    short: "A senior Chartered Accountant assigned to you.",
    detail: "You get a named CA who knows your business inside out — not a call center. Reach them on WhatsApp, email, or phone. Same-day responses, always.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80",
  },
  {
    icon: Globe,
    title: "Multi-State & Multi-Entity Support",
    short: "Operate across India without the chaos.",
    detail: "Whether you have 2 locations or 20, we centralize all accounting, GST registrations, and compliance across every state into a single clean dashboard.",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=900&q=80",
  },
  {
    icon: Lock,
    title: "Bank-Grade Data Security",
    short: "Your financial data is always protected.",
    detail: "256-bit encryption, secure cloud storage, role-based access controls, and annual security audits. We treat your data with the same care as your finances.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900&q=80",
  },
  {
    icon: BarChart2,
    title: "Proactive Tax Savings",
    short: "We find savings you didn't know existed.",
    detail: "Our tax team reviews your structure every quarter — identifying overlooked deductions, exemptions, and restructuring opportunities to legally reduce your tax burden.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=900&q=80",
  },
  {
    icon: Briefcase,
    title: "End-to-End Business Support",
    short: "From registration to scale — we're with you.",
    detail: "Company registration, MSME certification, bank liaison, investor-ready financials, and growth advisory — everything under one roof so you never need another firm.",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=900&q=80",
  },
];

const AUTOPLAY_MS = 3500;

const WhyUsSection = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive(p => (p + 1) % reasons.length), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="sec" style={{ background:"#f8f5f0", overflow:"hidden" }}>
      <div className="wrap">
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          style={{ marginBottom:"3.5rem" }}>
          <span className="lbl">Why LedgerElite</span>
          <h2 className="hdg">The LedgerElite<br/>Difference</h2>
        </motion.div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr", gap:"2rem" }} className="why-grid">
          {/* LEFT — tab list */}
          <div style={{ display:"flex", flexDirection:"column", gap:".75rem" }}
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {reasons.map((r, i) => (
              <motion.button key={r.title}
                initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay:i*.07 }}
                onClick={() => { setActive(i); setPaused(true); setTimeout(() => setPaused(false), 6000); }}
                style={{
                  display:"flex", alignItems:"center", gap:"1rem",
                  padding:"1.1rem 1.25rem",
                  background: i === active ? "#0a1628" : "#fff",
                  border: i === active ? "1px solid #0a1628" : "1px solid #e8e3dd",
                  cursor:"pointer", textAlign:"left", width:"100%",
                  transition:"all .35s",
                  boxShadow: i === active ? "0 8px 30px rgba(10,22,40,.15)" : "none",
                }}>
                {/* Icon */}
                <div style={{
                  width:"2.25rem", height:"2.25rem", flexShrink:0,
                  background: i === active ? "rgba(201,168,76,.15)" : "#f8f5f0",
                  border:`1px solid ${i === active ? "rgba(201,168,76,.4)" : "#e8e3dd"}`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  transition:"all .35s"
                }}>
                  <r.icon size={14} color="#c9a84c" strokeWidth={1.5} />
                </div>
                {/* Text */}
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ fontSize:".82rem", fontWeight:600, color: i === active ? "#fff" : "#0a1628", marginBottom:".15rem", transition:"color .35s" }}>{r.title}</p>
                  <p style={{ fontSize:".73rem", color: i === active ? "rgba(255,255,255,.5)" : "#94a3b8", fontWeight:300, lineHeight:1.4, transition:"color .35s" }}>{r.short}</p>
                </div>
                {/* Active indicator + progress */}
                <div style={{ width:"3px", alignSelf:"stretch", background: i === active ? "#c9a84c" : "transparent", transition:"background .35s", flexShrink:0, position:"relative", overflow:"hidden" }}>
                  {i === active && !paused && (
                    <div key={active} style={{ position:"absolute", top:0, left:0, width:"100%", background:"rgba(255,255,255,.3)", animation:`whyprog ${AUTOPLAY_MS}ms linear forwards` }} />
                  )}
                </div>
              </motion.button>
            ))}
          </div>

          {/* RIGHT — image + detail */}
          <div style={{ position:"relative" }}>
            <div style={{ position:"sticky", top:"6rem" }}>
              {/* Image */}
              <div style={{ position:"relative", overflow:"hidden", aspectRatio:"4/3" }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active}
                    src={reasons[active].image}
                    alt=""
                    initial={{ opacity:0, scale:1.05 }}
                    animate={{ opacity:1, scale:1 }}
                    exit={{ opacity:0 }}
                    transition={{ duration:.55 }}
                    style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover" }}
                  />
                </AnimatePresence>
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(10,22,40,.85) 0%, rgba(10,22,40,.2) 50%, transparent 100%)" }} />
                {/* Gold accent line */}
                <div style={{ position:"absolute", top:0, left:0, width:"4px", height:"100%", background:"#c9a84c" }} />
              </div>

              {/* Detail card */}
              <AnimatePresence mode="wait">
                <motion.div key={`d-${active}`}
                  initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                  transition={{ duration:.45, delay:.1 }}
                  style={{ background:"#0a1628", padding:"2rem" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:".75rem", marginBottom:"1rem" }}>
                    <div style={{ width:"2rem", height:"2rem", background:"rgba(201,168,76,.15)", border:"1px solid rgba(201,168,76,.3)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      {(() => { const Icon = reasons[active].icon; return <Icon size={13} color="#c9a84c" strokeWidth={1.5} />; })()}
                    </div>
                    <p style={{ fontFamily:"Playfair Display,serif", fontSize:"1.1rem", fontWeight:500, color:"#fff" }}>{reasons[active].title}</p>
                  </div>
                  <p style={{ color:"rgba(255,255,255,.55)", fontWeight:300, fontSize:".875rem", lineHeight:1.8 }}>{reasons[active].detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(min-width:768px){
          .why-grid { grid-template-columns: 1fr 1fr !important; align-items: start; }
        }
        @keyframes whyprog { from { height: 0%; } to { height: 100%; } }
      `}</style>
    </section>
  );
};

export default WhyUsSection;
