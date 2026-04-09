import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { tag:"Trusted by 500+ Businesses", heading:"Financial Clarity\nFor Your Business", sub:"Expert accounting, tax planning, and financial advisory services that drive growth and protect your wealth.", cta:"Book Free Consultation", image:"https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1800&q=85", stat:{ value:"₹500Cr+", label:"Assets Managed" } },
  { tag:"Tax Optimization Experts", heading:"Maximize Returns,\nCut Tax Burden", sub:"Strategic tax planning that legally reduces your liability and keeps more money where it belongs — with you.", cta:"Explore Tax Services", image:"https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1800&q=85", stat:{ value:"30%", label:"Avg. Tax Savings" } },
  { tag:"Audit & Compliance", heading:"Stay Compliant,\nStay Confident", sub:"Comprehensive audit and compliance support so you can focus on what matters most — growing your business.", cta:"Learn About Audits", image:"https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1800&q=85", stat:{ value:"100%", label:"Compliance Rate" } },
  { tag:"Business Advisory", heading:"Growth-Focused\nFinancial Advisory", sub:"From startup to scale-up, our advisors help you make decisions that accelerate growth and build lasting value.", cta:"Start Your Journey", image:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1800&q=85", stat:{ value:"15+", label:"Years of Excellence" } },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [pad, setPad] = useState("1.5rem");

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setPad(w >= 1200 ? "6rem" : w >= 768 ? "3rem" : "1.5rem");
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const goNext = () => setCurrent(p => (p + 1) % slides.length);
  const goPrev = () => setCurrent(p => (p - 1 + slides.length) % slides.length);

  useEffect(() => {
    const t = setInterval(goNext, 6000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[current];

  return (
    <section style={{ position:"relative", height:"100vh", minHeight:"600px", overflow:"hidden" }}>
      {/* BG */}
      <AnimatePresence mode="wait">
        <motion.div key={current}
          initial={{ opacity:0, scale:1.04 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0 }}
          transition={{ duration:1 }}
          style={{ position:"absolute", inset:0 }}>
          <img src={slide.image} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(to right, rgba(10,22,40,.92) 0%, rgba(10,22,40,.6) 55%, rgba(10,22,40,.2) 100%)" }} />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div style={{ position:"relative", zIndex:10, height:"100%", display:"flex", alignItems:"center", paddingLeft:pad, paddingRight:pad }}>
        <div style={{ width:"100%", maxWidth:"1600px", margin:"0 auto" }}>
          <AnimatePresence mode="wait">
            <motion.div key={`c-${current}`}
              initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-20 }}
              transition={{ duration:.7, delay:.2 }}
              style={{ maxWidth:"680px" }}>

              <div style={{ display:"flex", alignItems:"center", gap:".75rem", marginBottom:"1.5rem" }}>
                <div style={{ width:"2.5rem", height:"1px", background:"#c9a84c" }} />
                <span style={{ color:"#c9a84c", fontSize:".68rem", letterSpacing:".3em", textTransform:"uppercase", fontWeight:500 }}>{slide.tag}</span>
              </div>

              <h1 style={{ fontFamily:"Playfair Display,serif", fontSize:"clamp(2.5rem,6vw,5rem)", fontWeight:600, color:"#fff", lineHeight:1.1, marginBottom:"1.5rem", whiteSpace:"pre-line" }}>
                {slide.heading}
              </h1>

              <p style={{ color:"rgba(255,255,255,.6)", fontWeight:300, fontSize:"clamp(.9rem,1.5vw,1.1rem)", lineHeight:1.8, marginBottom:"2.5rem", maxWidth:"500px" }}>
                {slide.sub}
              </p>

              <div style={{ display:"flex", flexWrap:"wrap", gap:"1rem" }}>
                <a href="#contact" className="btn-gold">{slide.cta} <ArrowUpRight size={14} /></a>
                <a href="#services" className="btn-outline">Our Services <ArrowUpRight size={14} /></a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Stat card — desktop only */}
      {window.innerWidth >= 768 && (
        <AnimatePresence mode="wait">
          <motion.div key={`s-${current}`}
            initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
            transition={{ duration:.5, delay:.6 }}
            style={{ position:"absolute", bottom:"5rem", right:pad, background:"rgba(255,255,255,.1)", backdropFilter:"blur(12px)", border:"1px solid rgba(255,255,255,.15)", padding:"1.5rem 2rem", zIndex:10 }}>
            <p style={{ fontFamily:"Playfair Display,serif", fontSize:"2.5rem", fontWeight:600, color:"#c9a84c", lineHeight:1 }}>{slide.stat.value}</p>
            <p style={{ color:"rgba(255,255,255,.55)", fontSize:".65rem", letterSpacing:".2em", textTransform:"uppercase", marginTop:".4rem" }}>{slide.stat.label}</p>
          </motion.div>
        </AnimatePresence>
      )}

      {/* Controls */}
      <div style={{ position:"absolute", bottom:"2.5rem", left:0, right:0, zIndex:10, paddingLeft:pad, paddingRight:pad }}>
        <div style={{ width:"100%", maxWidth:"1600px", margin:"0 auto", display:"flex", alignItems:"center", gap:"1rem" }}>
          <button onClick={goPrev} style={{ width:"2.5rem", height:"2.5rem", border:"1px solid rgba(255,255,255,.3)", background:"none", cursor:"pointer", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", transition:"all .3s" }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor="#c9a84c"; e.currentTarget.style.color="#c9a84c"; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor="rgba(255,255,255,.3)"; e.currentTarget.style.color="#fff"; }}>
            <ChevronLeft size={16} />
          </button>
          <button onClick={goNext} style={{ width:"2.5rem", height:"2.5rem", border:"1px solid rgba(255,255,255,.3)", background:"none", cursor:"pointer", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", transition:"all .3s" }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor="#c9a84c"; e.currentTarget.style.color="#c9a84c"; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor="rgba(255,255,255,.3)"; e.currentTarget.style.color="#fff"; }}>
            <ChevronRight size={16} />
          </button>
          <div style={{ display:"flex", gap:".5rem", marginLeft:".5rem" }}>
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)}
                style={{ height:"2px", borderRadius:"2px", border:"none", cursor:"pointer", background:i===current?"#c9a84c":"rgba(255,255,255,.3)", width:i===current?"2rem":".75rem", transition:"all .3s" }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
