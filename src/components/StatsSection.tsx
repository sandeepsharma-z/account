import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Users, Award, Clock } from "lucide-react";

const stats = [
  { icon: Users,     value: 500,  suffix: "+",  label: "Businesses Served",    desc: "Across industries and sizes" },
  { icon: TrendingUp,value: 500,  prefix: "₹",  suffix: "Cr+", label: "Assets Under Management", desc: "And growing every quarter" },
  { icon: Award,     value: 98,   suffix: "%",  label: "Client Retention Rate", desc: "Because results speak" },
  { icon: Clock,     value: 15,   suffix: "+",  label: "Years of Excellence",   desc: "Trusted since 2009" },
];

const Counter = ({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
};

const StatsSection = () => (
  <section style={{ background:"#0a1628", position:"relative", overflow:"hidden", padding:"5rem 0" }}>
    {/* Decorative lines */}
    <div style={{ position:"absolute", inset:0, pointerEvents:"none" }}>
      {[20,40,60,80].map(p => (
        <div key={p} style={{ position:"absolute", top:0, bottom:0, left:`${p}%`, width:"1px", background:"rgba(255,255,255,.03)" }} />
      ))}
    </div>
    <motion.div animate={{ opacity:[.03,.06,.03] }} transition={{ duration:6, repeat:Infinity }}
      style={{ position:"absolute", inset:0, pointerEvents:"none", background:"radial-gradient(ellipse at 50% 50%, #c9a84c 0%, transparent 70%)" }} />

    <div className="wrap" style={{ position:"relative", zIndex:10 }}>
      <div className="g4">
        {stats.map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*.12 }}
            style={{ textAlign:"center", padding:"2rem 1rem", position:"relative" }}>
            {/* Icon */}
            <div style={{ width:"3.5rem", height:"3.5rem", margin:"0 auto 1.5rem", background:"rgba(201,168,76,.1)", border:"1px solid rgba(201,168,76,.2)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <s.icon size={18} color="#c9a84c" strokeWidth={1.5} />
            </div>
            {/* Number */}
            <p style={{ fontFamily:"Playfair Display,serif", fontSize:"clamp(2.5rem,4vw,3.5rem)", fontWeight:700, color:"#c9a84c", lineHeight:1, marginBottom:".5rem" }}>
              <Counter value={s.value} prefix={(s as any).prefix} suffix={s.suffix} />
            </p>
            <p style={{ fontSize:".85rem", fontWeight:600, color:"#fff", marginBottom:".35rem", letterSpacing:".02em" }}>{s.label}</p>
            <p style={{ fontSize:".75rem", color:"rgba(255,255,255,.35)", fontWeight:300 }}>{s.desc}</p>
            {/* Divider — not on last */}
            {i < stats.length - 1 && (
              <div style={{ position:"absolute", top:"50%", right:0, width:"1px", height:"60%", transform:"translateY(-50%)", background:"rgba(255,255,255,.06)" }} />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
