import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = ["Services", "About", "Process", "Results", "Blog", "Contact"];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [pad, setPad] = useState("1.5rem");

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setPad(w >= 1200 ? "6rem" : w >= 768 ? "3rem" : "1.5rem");
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const navBg = scrolled ? "rgba(255,255,255,0.97)" : "rgba(0,0,0,0)";
  const shadow = scrolled ? "0 1px 20px rgba(0,0,0,0.08)" : "none";
  const textColor = scrolled ? "#0a1628" : "#fff";
  const backdropF = scrolled ? "blur(12px)" : "none";

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, background: navBg, boxShadow: shadow, backdropFilter: backdropF, transition: "all 0.4s" }}>
      <div style={{ width:"100%", maxWidth:"1600px", margin:"0 auto", paddingLeft:pad, paddingRight:pad, display: "flex", alignItems: "center", justifyContent: "space-between", height: "5rem" }}>

        {/* Logo */}
        <a href="#" style={{ display: "flex", alignItems: "center", gap: ".6rem", textDecoration: "none" }}>
          <div style={{ width: "2.2rem", height: "2.2rem", background: "#c9a84c", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontFamily: "Playfair Display,serif", color: "#0a1628", fontWeight: 700, fontSize: ".9rem" }}>L</span>
          </div>
          <span style={{ fontFamily: "Playfair Display,serif", fontSize: "1.3rem", fontWeight: 600, color: textColor, transition: "color .3s", letterSpacing: "-.01em" }}>
            Ledger<span style={{ color: "#c9a84c" }}>Elite</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
          <div style={{ display: "none", alignItems: "center", gap: "2.5rem" }} className="nav-links">
            {links.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`}
                style={{ fontSize: ".7rem", letterSpacing: ".15em", textTransform: "uppercase", fontWeight: 500, color: scrolled ? "rgba(10,22,40,.65)" : "rgba(255,255,255,.8)", transition: "color .3s", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
                onMouseLeave={(e) => (e.currentTarget.style.color = scrolled ? "rgba(10,22,40,.65)" : "rgba(255,255,255,.8)")}
              >{l}</a>
            ))}
          </div>
          <a href="#contact" className="btn-gold" style={{ display: "none", padding: ".65rem 1.5rem", fontSize: ".65rem" }} id="nav-cta">
            Free Consultation <ArrowUpRight size={12} />
          </a>
          <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", cursor: "pointer", color: textColor, display: "flex" }} id="hamburger">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            style={{ background: "#fff", borderTop: "1px solid #f0ede8", overflow: "hidden" }}>
            <div style={{ padding: "1.5rem 2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              {links.map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
                  style={{ fontSize: ".7rem", letterSpacing: ".2em", textTransform: "uppercase", color: "rgba(10,22,40,.6)", textDecoration: "none", padding: ".25rem 0" }}>
                  {l}
                </a>
              ))}
              <a href="#contact" className="btn-gold" style={{ justifyContent: "center", marginTop: ".5rem" }}>
                Free Consultation <ArrowUpRight size={12} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media(min-width:768px){
          .nav-links { display:flex !important; }
          #nav-cta { display:inline-flex !important; }
          #hamburger { display:none !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
