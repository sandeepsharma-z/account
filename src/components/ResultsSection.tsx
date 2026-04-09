import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const cases = [
  { industry:"Manufacturing", client:"Mid-size Industrial Co.",  result:"Saved ₹42L in taxes through strategic restructuring",        detail:"Identified overlooked deductions and restructured entity — reducing annual tax burden by 38%.", metric:"₹42L Saved", image:"https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=800&q=80" },
  { industry:"Technology",    client:"SaaS Startup",             result:"Achieved full compliance readiness for Series A funding",    detail:"Cleaned 3 years of books and prepared investor-grade financials in 45 days.",                  metric:"45 Days",   image:"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80" },
  { industry:"Retail Chain",  client:"Multi-location Retailer",  result:"Reduced accounting costs by 60% with automation",           detail:"Automated GST filing and centralized reporting across 12 locations — saving 40+ hours monthly.", metric:"60% Cut",   image:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80" },
];

const ResultsSection = () => (
  <section id="results" className="sec" style={{ background:"#0a1628", position:"relative", overflow:"hidden" }}>
    {/* Subtle radial glow */}
    <motion.div animate={{ opacity:[.03,.07,.03] }} transition={{ duration:6, repeat:Infinity }}
      style={{ position:"absolute", inset:0, pointerEvents:"none", background:"radial-gradient(ellipse at 20% 50%, #c9a84c 0%, transparent 60%)" }} />
    {/* Decorative vertical lines */}
    <div style={{ position:"absolute", inset:0, pointerEvents:"none" }}>
      {[25,50,75].map(p => (
        <div key={p} style={{ position:"absolute", top:0, bottom:0, left:`${p}%`, width:"1px", background:"rgba(255,255,255,.03)" }} />
      ))}
    </div>

    <div className="wrap" style={{ position:"relative", zIndex:10 }}>
      <div style={{ display:"flex", flexWrap:"wrap", justifyContent:"space-between", alignItems:"flex-end", gap:"1.5rem", marginBottom:"3.5rem" }}>
        <div>
          <span className="lbl">Client Success</span>
          <h2 className="hdg-w">Results That<br/>Speak for Themselves</h2>
        </div>
        <a href="#contact" className="btn-gold">See All Cases <ArrowUpRight size={14} /></a>
      </div>

      <div className="g3">
        {cases.map((c, i) => (
          <motion.div key={i}
            initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*.12 }}
            style={{
              background:"rgba(255,255,255,.04)",
              border:"1px solid rgba(255,255,255,.08)",
              overflow:"hidden", transition:"all .4s", cursor:"pointer"
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,.07)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,.3)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 20px 60px rgba(0,0,0,.4)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.04)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,.08)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}>
            {/* Image */}
            <div style={{ position:"relative", aspectRatio:"16/9", overflow:"hidden" }}>
              <img src={c.image} alt="" style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform .6s" }}
                onMouseEnter={e => e.currentTarget.style.transform="scale(1.06)"}
                onMouseLeave={e => e.currentTarget.style.transform="scale(1)"} />
              <div style={{ position:"absolute", inset:0, background:"rgba(10,22,40,.45)" }} />
              {/* Industry badge */}
              <div style={{ position:"absolute", top:"1rem", left:"1rem", background:"#c9a84c", padding:".2rem .65rem" }}>
                <span style={{ fontSize:".58rem", letterSpacing:".2em", textTransform:"uppercase", color:"#0a1628", fontWeight:700 }}>{c.industry}</span>
              </div>
              {/* Metric */}
              <p style={{ position:"absolute", bottom:"1rem", right:"1rem", fontFamily:"Playfair Display,serif", fontSize:"1.6rem", fontWeight:700, color:"#fff" }}>{c.metric}</p>
            </div>

            {/* Body */}
            <div style={{ padding:"1.75rem" }}>
              <p style={{ fontSize:".6rem", color:"#c9a84c", letterSpacing:".2em", textTransform:"uppercase", marginBottom:".5rem" }}>{c.client}</p>
              <h3 style={{ fontFamily:"Playfair Display,serif", fontSize:"1.1rem", fontWeight:500, color:"#fff", marginBottom:".75rem", lineHeight:1.4 }}>{c.result}</h3>
              <p style={{ color:"rgba(255,255,255,.4)", fontSize:".85rem", fontWeight:300, lineHeight:1.7, marginBottom:"1.25rem" }}>{c.detail}</p>
              <div style={{ display:"flex", alignItems:"center", gap:".4rem", fontSize:".6rem", letterSpacing:".15em", textTransform:"uppercase", color:"rgba(201,168,76,.6)", borderTop:"1px solid rgba(255,255,255,.07)", paddingTop:"1rem" }}>
                Read Case Study <ArrowUpRight size={11} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ResultsSection;
