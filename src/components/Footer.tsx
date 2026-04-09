import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";

const SI = ({ label, path }: { label: string; path: string }) => (
  <a href="#" style={{ display:"flex", alignItems:"center", gap:".6rem", color:"rgba(255,255,255,.35)", fontSize:".875rem", fontWeight:300, textDecoration:"none", transition:"color .3s", width:"fit-content" }}
    onMouseEnter={e=>e.currentTarget.style.color="#c9a84c"} onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,.35)"}>
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d={path}/></svg>
    {label}
  </a>
);
const LI = ({ text, href="#" }: { text: string; href?: string }) => (
  <a href={href} style={{ color:"rgba(255,255,255,.35)", fontSize:".875rem", fontWeight:300, textDecoration:"none", transition:"color .3s", width:"fit-content" }}
    onMouseEnter={e=>e.currentTarget.style.color="#c9a84c"} onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,.35)"}>{text}</a>
);
const P = { li:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", ig:"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z", yt:"M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z", tw:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" };

const Footer = () => (
  <footer style={{ background:"#070e1c", color:"#fff" }}>
    <div style={{ height:"1px", background:"linear-gradient(to right,transparent,rgba(201,168,76,.4),transparent)" }} />
    <div className="wrap" style={{ paddingTop:"4rem", paddingBottom:"2.5rem" }}>
      {/* Brand row */}
      <div style={{ display:"flex", flexWrap:"wrap", justifyContent:"space-between", alignItems:"flex-end", gap:"2rem", paddingBottom:"3rem", borderBottom:"1px solid rgba(255,255,255,.06)" }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:".6rem", marginBottom:".75rem" }}>
            <div style={{ width:"2.2rem", height:"2.2rem", background:"#c9a84c", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ fontFamily:"Playfair Display,serif", color:"#0a1628", fontWeight:700, fontSize:".9rem" }}>L</span>
            </div>
            <span style={{ fontFamily:"Playfair Display,serif", fontSize:"1.5rem", fontWeight:600 }}>Ledger<span style={{ color:"#c9a84c" }}>Elite</span></span>
          </div>
          <p style={{ color:"rgba(255,255,255,.35)", fontWeight:300, fontSize:".875rem", maxWidth:"20rem", lineHeight:1.7 }}>
            Premium accounting & financial services for businesses that demand excellence.
          </p>
        </div>
        <a href="#contact" className="btn-gold">Book Free Consultation <ArrowUpRight size={13} /></a>
      </div>

      {/* Links */}
      <div className="gf" style={{ padding:"3rem 0", borderBottom:"1px solid rgba(255,255,255,.06)" }}>
        <div style={{ display:"flex", flexDirection:"column", gap:".75rem" }}>
          <h4 style={{ fontSize:".62rem", letterSpacing:".25em", textTransform:"uppercase", color:"rgba(255,255,255,.35)", marginBottom:".5rem" }}>Services</h4>
          {["Accounting & Bookkeeping","Tax Planning","Audit & Assurance","Financial Advisory","Company Registration"].map(s=><LI key={s} text={s} href="#services" />)}
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:".75rem" }}>
          <h4 style={{ fontSize:".62rem", letterSpacing:".25em", textTransform:"uppercase", color:"rgba(255,255,255,.35)", marginBottom:".5rem" }}>Company</h4>
          {["About Us","Our Team","Case Studies","Blog","Careers"].map(l=><LI key={l} text={l} />)}
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:"1rem" }}>
          <h4 style={{ fontSize:".62rem", letterSpacing:".25em", textTransform:"uppercase", color:"rgba(255,255,255,.35)", marginBottom:".5rem" }}>Contact</h4>
          {[{icon:Phone,text:"+91 98765 43210"},{icon:Mail,text:"hello@ledgerelite.in"},{icon:MapPin,text:"Mumbai | Delhi | Bangalore"}].map(({icon:Icon,text})=>(
            <div key={text} style={{ display:"flex", alignItems:"flex-start", gap:".75rem", color:"rgba(255,255,255,.35)", fontSize:".875rem", fontWeight:300 }}>
              <Icon size={13} color="#c9a84c" strokeWidth={1.5} style={{ marginTop:".15rem", flexShrink:0 }} />{text}
            </div>
          ))}
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:".75rem" }}>
          <h4 style={{ fontSize:".62rem", letterSpacing:".25em", textTransform:"uppercase", color:"rgba(255,255,255,.35)", marginBottom:".5rem" }}>Follow Us</h4>
          <SI label="LinkedIn" path={P.li} />
          <SI label="Instagram" path={P.ig} />
          <SI label="YouTube" path={P.yt} />
          <SI label="Twitter / X" path={P.tw} />
        </div>
      </div>

      {/* Bottom */}
      <div style={{ display:"flex", flexWrap:"wrap", justifyContent:"space-between", alignItems:"center", gap:"1rem", paddingTop:"2rem" }}>
        <p style={{ color:"rgba(255,255,255,.2)", fontSize:".75rem" }}>© 2026 LedgerElite Chartered Accountants. All rights reserved.</p>
        <div style={{ display:"flex", gap:"1.5rem" }}>
          {["Privacy Policy","Terms of Service","Disclaimer"].map(item=>(
            <a key={item} href="#" style={{ color:"rgba(255,255,255,.2)", fontSize:".75rem", textDecoration:"none", transition:"color .3s" }}
              onMouseEnter={e=>e.currentTarget.style.color="#c9a84c"} onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,.2)"}>{item}</a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
