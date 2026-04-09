import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  { name: "Rajesh Mehta", role: "Director, Mehta Industries", quote: "LedgerElite transformed our financial operations completely. Their proactive tax planning alone saved us over ₹40 lakhs last year. The team is responsive, knowledgeable, and genuinely invested in our success.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" },
  { name: "Priya Sharma", role: "Founder, TechNova Pvt. Ltd.", quote: "As a startup founder, having LedgerElite on our side was a game changer. They helped us get investor-ready, handled all compliance, and gave us the financial clarity we needed to scale confidently.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" },
  { name: "Anil Kapoor", role: "CEO, Kapoor Retail Chain", quote: "Managing accounts across 12 locations was a nightmare before LedgerElite. They streamlined everything, automated our GST filings, and gave us real-time visibility. Absolutely recommend them.", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80" },
  { name: "Sunita Reddy", role: "CFO, Reddy Pharmaceuticals", quote: "Their statutory audit team is thorough, professional, and always available. They've helped us build investor confidence and maintain spotless compliance across all our entities.", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80" },
  { name: "Vikram Joshi", role: "MD, Joshi Constructions", quote: "LedgerElite helped us navigate a very complex GST structure for our construction projects. Their expertise saved us from potential penalties and optimized our working capital significantly.", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80" },
  { name: "Neha Gupta", role: "Partner, Gupta & Associates", quote: "Switched to LedgerElite two years ago and haven't looked back. Their team handles everything seamlessly — from monthly bookkeeping to annual audits. Truly a one-stop financial partner.", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80" },
];

const INTERVAL = 5000;
const all = [...testimonials, ...testimonials, ...testimonials];

const TestimonialsSection = () => {
  const total = testimonials.length;
  const [visible, setVisible] = useState(window.innerWidth >= 768 ? 3 : 1);
  const [index, setIndex] = useState(total);
  const [trans, setTrans] = useState(false);

  useEffect(() => {
    const h = () => setVisible(window.innerWidth >= 768 ? 3 : 1);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);

  const slide = (next: number) => {
    if (trans) return;
    setTrans(true); setIndex(next);
    setTimeout(() => setTrans(false), 450);
  };

  useEffect(() => {
    if (!trans) setIndex(p => p >= total * 2 ? p - total : p < total ? p + total : p);
  }, [trans]);

  useEffect(() => {
    const t = setInterval(() => {
      setTrans(true);
      setIndex(p => p + 1);
      setTimeout(() => setTrans(false), 450);
    }, INTERVAL);
    return () => clearInterval(t);
  }, []);

  const activeDot = ((index % total) + total) % total;
  const trackW = (all.length / visible) * 100;
  const tx = -(index * (100 / visible)) / (all.length / visible);

  return (
    <section className="sec" style={{ background: "#fff" }}>
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <span className="lbl">Client Stories</span>
          <h2 style={{ fontFamily: "Playfair Display,serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 600, color: "#0a1628" }}>
            What Our Clients Say
          </h2>
        </motion.div>

        <div style={{ overflow: "hidden" }}>
          <div style={{
            display: "flex",
            width: `${trackW}%`,
            transform: `translateX(${tx}%)`,
            transition: trans ? "transform .45s cubic-bezier(.4,0,.2,1)" : "none",
          }}>
            {all.map((t, i) => (
              <div key={i} style={{ width: `${100 / all.length}%`, padding: "0 .75rem" }}>
                <div style={{ background: "#f8f5f0", padding: "2rem", height: "100%", display: "flex", flexDirection: "column", gap: "1rem", border: "1px solid transparent", transition: "border-color .3s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,.3)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "transparent")}>
                  <div style={{ display: "flex", gap: ".25rem" }}>
                    {[...Array(5)].map((_, s) => <Star key={s} size={12} fill="#c9a84c" color="#c9a84c" />)}
                  </div>
                  <Quote size={22} color="rgba(201,168,76,.35)" />
                  <p style={{ color: "#64748b", fontWeight: 300, fontSize: ".875rem", lineHeight: 1.8, fontStyle: "italic", flex: 1 }}>"{t.quote}"</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", paddingTop: "1rem", borderTop: "1px solid #e8e3dd" }}>
                    <img src={t.avatar} alt={t.name} style={{ width: "3rem", height: "3rem", borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(201,168,76,.3)" }} />
                    <div>
                      <p style={{ fontFamily: "Playfair Display,serif", fontSize: ".9rem", fontWeight: 500, color: "#0a1628" }}>{t.name}</p>
                      <p style={{ color: "#64748b", fontSize: ".75rem", marginTop: ".2rem" }}>{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginTop: "2.5rem" }}>
          <button onClick={() => slide(index - 1)}
            style={{ width: "2.5rem", height: "2.5rem", border: "1px solid #e5e7eb", background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(10,22,40,.4)", transition: "all .3s" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#c9a84c"; e.currentTarget.style.color = "#c9a84c"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.color = "rgba(10,22,40,.4)"; }}>
            <ChevronLeft size={16} />
          </button>
          <div style={{ display: "flex", gap: ".5rem" }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => slide(total + i)}
                style={{ height: "4px", borderRadius: "4px", border: "none", cursor: "pointer", background: i === activeDot ? "#c9a84c" : "#e5e7eb", width: i === activeDot ? "2rem" : ".75rem", transition: "all .3s" }} />
            ))}
          </div>
          <button onClick={() => slide(index + 1)}
            style={{ width: "2.5rem", height: "2.5rem", border: "1px solid #e5e7eb", background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(10,22,40,.4)", transition: "all .3s" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#c9a84c"; e.currentTarget.style.color = "#c9a84c"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.color = "rgba(10,22,40,.4)"; }}>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
