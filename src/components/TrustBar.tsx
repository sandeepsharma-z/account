import { motion } from "framer-motion";
import { Shield, Award, Users, TrendingUp, Star } from "lucide-react";

const stats = [
  { icon: Users,      value: "500+",   label: "Business Clients"  },
  { icon: TrendingUp, value: "₹500Cr+",label: "Assets Managed"    },
  { icon: Shield,     value: "100%",   label: "Compliance Rate"   },
  { icon: Award,      value: "15+",    label: "Years of Excellence"},
  { icon: Star,       value: "4.9/5",  label: "Client Rating"     },
];

const TrustBar = () => (
  <section style={{ background: "#0a1628", padding: "3rem 0" }}>
    <div className="wrap">
      <div className="g5">
        {stats.map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}
            style={{ display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center" }}>
            <s.icon size={22} color="#c9a84c" strokeWidth={1.5} style={{ marginBottom:".75rem" }} />
            <p style={{ fontFamily:"Playfair Display,serif", fontSize:"2rem", fontWeight:600, color:"#fff", marginBottom:".25rem" }}>{s.value}</p>
            <p style={{ color:"rgba(255,255,255,.35)", fontSize:".62rem", letterSpacing:".15em", textTransform:"uppercase" }}>{s.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustBar;
