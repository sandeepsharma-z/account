import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const posts = [
  { category:"Tax Planning",    date:"Apr 2026", readTime:"5 min", title:"10 Tax-Saving Strategies Every Business Owner Must Know in 2026",    excerpt:"From Section 80C deductions to GST input credits — discover the top legal strategies that can dramatically reduce your tax outgo this year.", image:"https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80" },
  { category:"GST Updates",     date:"Mar 2026", readTime:"4 min", title:"GST Changes 2026: What Your Business Needs to Know Right Now",        excerpt:"The latest GST amendments affect invoicing, ITC claims, and e-invoicing thresholds. Here's a plain-English breakdown of what changes.",     image:"https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80" },
  { category:"Business Finance",date:"Feb 2026", readTime:"6 min", title:"Cash Flow Management: The #1 Reason Profitable Businesses Fail",      excerpt:"Positive P&L doesn't mean positive cash flow. Learn the critical differences and the systems successful businesses use to never run out.", image:"https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80" },
];

const BlogSection = () => (
  <section id="blog" className="sec" style={{ background:"#f8f5f0" }}>
    <div className="wrap">
      <div style={{ display:"flex", flexWrap:"wrap", justifyContent:"space-between", alignItems:"flex-end", gap:"1.5rem", marginBottom:"3.5rem" }}>
        <div>
          <span className="lbl">Insights</span>
          <h2 className="hdg">Financial Insights<br/>&amp; Expert Advice</h2>
        </div>
        <a href="#" className="btn-outline">View All Articles <ArrowUpRight size={14} /></a>
      </div>
      <div className="g3">
        {posts.map((p, i) => (
          <motion.a key={i} href="#"
            initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*.1 }}
            className="blog-card"
            style={{ background:"#fff", overflow:"hidden", display:"block", transition:"box-shadow .4s, transform .4s" }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow="0 20px 60px rgba(0,0,0,.12)"; e.currentTarget.style.transform="translateY(-6px)"; (e.currentTarget.querySelector(".blog-img") as HTMLElement).style.transform="scale(1.07)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow="none"; e.currentTarget.style.transform="translateY(0)"; (e.currentTarget.querySelector(".blog-img") as HTMLElement).style.transform="scale(1)"; }}>
            <div style={{ aspectRatio:"16/10", overflow:"hidden", position:"relative" }}>
              <img src={p.image} alt="" className="blog-img" style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform .7s cubic-bezier(.4,0,.2,1)" }} />
              <div style={{ position:"absolute", top:"1rem", left:"1rem", background:"#0a1628", padding:".2rem .6rem" }}>
                <span style={{ fontSize:".6rem", letterSpacing:".2em", textTransform:"uppercase", color:"#c9a84c", fontWeight:500 }}>{p.category}</span>
              </div>
            </div>
            <div style={{ padding:"1.75rem" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:".75rem" }}>
                <span style={{ fontSize:".75rem", color:"#64748b" }}>{p.date}</span>
                <span style={{ fontSize:".75rem", color:"#64748b" }}>{p.readTime} read</span>
              </div>
              <h3 style={{ fontFamily:"Playfair Display,serif", fontSize:"1.1rem", fontWeight:500, color:"#0a1628", lineHeight:1.4, marginBottom:".75rem" }}>{p.title}</h3>
              <p style={{ color:"#64748b", fontSize:".85rem", fontWeight:300, lineHeight:1.7, marginBottom:"1.25rem", display:"-webkit-box", WebkitLineClamp:3, WebkitBoxOrient:"vertical", overflow:"hidden" }}>{p.excerpt}</p>
              <div style={{ display:"flex", alignItems:"center", gap:".4rem", fontSize:".62rem", letterSpacing:".15em", textTransform:"uppercase", color:"rgba(10,22,40,.35)", borderTop:"1px solid #f0ede8", paddingTop:"1rem" }}>
                Read Article <ArrowUpRight size={11} />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

export default BlogSection;
