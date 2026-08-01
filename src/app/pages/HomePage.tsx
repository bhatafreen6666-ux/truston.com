import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "motion/react";
import { ArrowRight, Zap, Award } from "lucide-react";
import { NavLink } from "react-router";
import logoImg from "@/imports/Frame_1__3_.png";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { R, T, LG, TXT, BODY, W, StatCell, FadeUp, Tag, TestimonialsBlock, CTABlock, CheckItem } from "../shared";

/* ── Wire background ─────────────────────────────────────────────────────── */
const NODES = [
  { x:720, y:140 },
  { x:320, y:280 }, { x:580, y:310 }, { x:880, y:290 }, { x:1120, y:260 },
  { x:160, y:450 }, { x:420, y:490 }, { x:660, y:470 }, { x:900, y:460 }, { x:1180, y:440 },
  { x:280, y:640 }, { x:540, y:620 }, { x:780, y:650 }, { x:1060, y:630 },
  { x:100, y:760 }, { x:380, y:780 }, { x:700, y:800 }, { x:980, y:790 }, { x:1300, y:760 },
];
const EDGES = [
  [0,1],[0,2],[0,3],[0,4],
  [1,5],[1,6],[2,6],[2,7],[3,7],[3,8],[4,8],[4,9],
  [5,10],[6,10],[6,11],[7,11],[7,12],[8,12],[8,13],[9,13],
  [10,14],[10,15],[11,15],[11,16],[12,16],[12,17],[13,17],[13,18],
];
const PULSES = [
  { edge:0, col:R, dur:2.2, delay:0 }, { edge:2, col:"#3ab8e8", dur:2.8, delay:0.6 },
  { edge:4, col:R, dur:2.0, delay:1.1 }, { edge:7, col:"#3ab8e8", dur:2.5, delay:0.3 },
  { edge:10, col:R, dur:2.1, delay:0.8 }, { edge:13, col:"#3ab8e8", dur:2.6, delay:1.4 },
  { edge:16, col:R, dur:2.3, delay:0.2 }, { edge:19, col:"#3ab8e8", dur:2.4, delay:1.0 },
  { edge:22, col:R, dur:2.2, delay:0.5 }, { edge:25, col:"#3ab8e8", dur:2.7, delay:1.7 },
];

function WireBackground() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <filter id="blur_sm"><feGaussianBlur stdDeviation="2.5"/></filter>
      </defs>
      {EDGES.map(([a,b], i) => {
        const na = NODES[a], nb = NODES[b];
        return (
          <g key={i}>
            <line x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="#3ab8e8" strokeWidth="1.5" strokeOpacity="0.06" filter="url(#blur_sm)"/>
            <motion.line x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="#3ab8e8" strokeWidth="0.8"
              animate={{ strokeDashoffset:[0,-18] }} transition={{ repeat:Infinity, duration:2+i*0.08, ease:"linear" }}
              strokeDasharray="5 4" strokeOpacity="0.22"/>
          </g>
        );
      })}
      {PULSES.map((p, i) => {
        const edge = EDGES[p.edge % EDGES.length]; if (!edge) return null;
        const na = NODES[edge[0]], nb = NODES[edge[1]];
        return (
          <motion.circle key={i} r="4" fill={p.col} filter="url(#blur_sm)"
            animate={{ cx:[na.x,nb.x,na.x], cy:[na.y,nb.y,na.y] }}
            transition={{ repeat:Infinity, duration:p.dur, delay:p.delay, ease:"easeInOut" }}/>
        );
      })}
      {NODES.map((n, i) => (
        <g key={i}>
          <motion.circle cx={n.x} cy={n.y} r="10" fill="none"
            stroke={i%3===0?R:"#3ab8e8"} strokeWidth="0.8"
            animate={{ r:[8,18,8], strokeOpacity:[0.5,0,0.5] }}
            transition={{ repeat:Infinity, duration:2.4+i*0.15, delay:i*0.12, ease:"easeOut" }}/>
          <motion.circle cx={n.x} cy={n.y} r="3" fill={i%3===0?R:"#3ab8e8"}
            animate={{ r:[2.5,4,2.5], opacity:[0.7,1,0.7] }}
            transition={{ repeat:Infinity, duration:2+i*0.1, delay:i*0.1, ease:"easeInOut" }}/>
          <circle cx={n.x} cy={n.y} r="1.5" fill="white" opacity="0.6"/>
        </g>
      ))}
      {[[50,200,200,200],[200,200,200,350],[1100,150,1100,300],[1100,300,1250,300]].map(([x1,y1,x2,y2],i)=>(
        <motion.line key={`c${i}`} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke={R} strokeWidth="0.6" animate={{ strokeOpacity:[0,0.18,0.18] }}
          transition={{ duration:0.5, delay:0.8+i*0.06 }} strokeDasharray="3 3"/>
      ))}
    </svg>
  );
}

/* ── Hero ─────────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative overflow-hidden" style={{ minHeight:"100svh", background:"#06111B" }}>
      <WireBackground/>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background:"radial-gradient(ellipse 70% 60% at 65% 45%,rgba(27,58,74,0.55) 0%,transparent 70%)" }}/>
      <div className="absolute -top-20 right-48 w-96 h-96 rounded-full pointer-events-none opacity-[0.12]"
        style={{ background:R, filter:"blur(80px)" }}/>
      <div className="absolute bottom-0 inset-x-0 h-40 pointer-events-none"
        style={{ background:"linear-gradient(to top,#06111B 0%,transparent 100%)" }}/>

      <div className={`${W} relative z-10 min-h-[100svh] flex items-center`}>
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 w-full items-center py-24 lg:py-20">
          <div>
            <motion.div initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.25 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border mb-7"
              style={{ borderColor:"rgba(227,30,36,0.4)", background:"rgba(227,30,36,0.1)" }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background:R }}/>
              <span className="text-[11px] font-bold tracking-[0.22em] uppercase"
                style={{ color:"#ff9999", fontFamily:"'Inter',sans-serif" }}>Think Tech · Trust Us</span>
            </motion.div>

            {[
              { t:"Building",              c:"#ffffff",                d:0.35 },
              { t:"Smarter.",              c:R,                       d:0.44 },
              { t:"Protecting Better.",    c:"rgba(255,255,255,0.72)",d:0.53 },
              { t:"Engineering Tomorrow.",c:"rgba(255,255,255,0.25)", d:0.62 },
            ].map(({ t, c, d }) => (
              <motion.h1 key={t} initial={{ opacity:0, x:-24 }} animate={{ opacity:1, x:0 }}
                transition={{ delay:d, duration:0.65, ease:[0.22,1,0.36,1] }}
                className="font-black leading-none"
                style={{ fontFamily:"'Space Grotesk',sans-serif", color:c,
                  fontSize:"clamp(1.9rem,4vw,3.4rem)", marginBottom:"0.12em" }}>
                {t}
              </motion.h1>
            ))}

            <motion.p initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.75 }}
              className="mt-5 mb-8 text-sm leading-relaxed"
              style={{ color:"rgba(255,255,255,0.48)", fontFamily:"'Inter',sans-serif", maxWidth:400 }}>
              Complete Low Voltage &amp; Security System solutions — CCTV, fire alarms, access control, networking &amp; smart building automation.
            </motion.p>

            <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.86 }}
              className="flex flex-wrap gap-3 mb-10">
              <NavLink to="/services"
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-white"
                style={{ background:R, fontFamily:"'Space Grotesk',sans-serif",
                  fontSize:"0.9rem", boxShadow:`0 8px 32px rgba(227,30,36,0.45)` }}>
                Our Services <ArrowRight size={15}/>
              </NavLink>
              <NavLink to="/projects"
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-white"
                style={{ border:"2px solid rgba(255,255,255,0.22)", fontFamily:"'Space Grotesk',sans-serif",
                  fontSize:"0.9rem", background:"rgba(255,255,255,0.05)" }}>
                View Projects
              </NavLink>
            </motion.div>

            <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:1.0 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t"
              style={{ borderColor:"rgba(255,255,255,0.08)" }}>
              {[{n:"520+",label:"Projects"},{n:"5+",label:"Years Exp."},{n:"60+",label:"Engineers"},{n:"98%",label:"Satisfaction"}]
                .map(s=><StatCell key={s.label} n={s.n} label={s.label} light/>)}
            </motion.div>
          </div>

          <motion.div initial={{ opacity:0, x:32 }} animate={{ opacity:1, x:0 }}
            transition={{ delay:0.5, duration:0.8, ease:[0.22,1,0.36,1] }}
            className="hidden lg:flex flex-col gap-4 items-end">
            <motion.div className="flex items-center gap-3 px-5 py-4 rounded-2xl w-full"
              style={{ background:"rgba(255,255,255,0.05)", backdropFilter:"blur(18px)", border:"1px solid rgba(255,255,255,0.1)" }}
              animate={{ y:[0,-8,0] }} transition={{ repeat:Infinity, duration:4, ease:"easeInOut" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background:"rgba(34,197,94,0.15)", border:"1px solid rgba(34,197,94,0.3)" }}>
                <span className="w-3 h-3 rounded-full animate-pulse" style={{ background:"#22c55e", boxShadow:"0 0 10px #22c55e", display:"block" }}/>
              </div>
              <div>
                <div className="text-xs font-bold text-white" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>All Systems Live</div>
                <div className="text-[10px]" style={{ color:"rgba(255,255,255,0.42)", fontFamily:"'Inter',sans-serif" }}>520 endpoints · Secured</div>
              </div>
            </motion.div>
            <motion.div className="flex items-center gap-4 px-5 py-4 rounded-2xl w-full"
              style={{ background:"rgba(227,30,36,0.12)", backdropFilter:"blur(18px)", border:"1px solid rgba(227,30,36,0.25)" }}
              animate={{ y:[0,8,0] }} transition={{ repeat:Infinity, duration:3.5, ease:"easeInOut", delay:0.8 }}>
              <div>
                <div className="text-3xl font-black" style={{ color:R, fontFamily:"'Space Grotesk',sans-serif" }}>520+</div>
                <div className="text-[11px] font-semibold text-white" style={{ fontFamily:"'Inter',sans-serif" }}>Projects Delivered</div>
                <div className="text-[10px] mt-0.5" style={{ color:"#22c55e" }}>↑ 18% this year</div>
              </div>
            </motion.div>
            <motion.div className="flex items-center gap-3 px-5 py-4 rounded-2xl w-full"
              style={{ background:"rgba(255,255,255,0.05)", backdropFilter:"blur(18px)", border:"1px solid rgba(58,184,232,0.2)" }}
              animate={{ y:[0,-6,0] }} transition={{ repeat:Infinity, duration:4.5, ease:"easeInOut", delay:1.5 }}>
              <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center"
                style={{ background:"rgba(58,184,232,0.15)", border:"1px solid rgba(58,184,232,0.3)" }}>
                <span className="text-lg font-black" style={{ color:"#3ab8e8", fontFamily:"'Space Grotesk',sans-serif" }}>60</span>
              </div>
              <div>
                <div className="text-xs font-bold text-white" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Certified Engineers</div>
                <div className="text-[10px]" style={{ color:"rgba(255,255,255,0.42)", fontFamily:"'Inter',sans-serif" }}>Axis · Bosch · Cisco · Honeywell</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── Marquee ─────────────────────────────────────────────────────────────── */
function Marquee() {
  const items = ["Hospitals","Hotels","Universities","Government","Commercial Buildings","Industrial","Research Centers","Data Centers"];
  return (
    <div className="overflow-hidden py-3.5" style={{ background:"#0D1F2D" }}>
      <motion.div className="flex gap-12 whitespace-nowrap"
        animate={{ x:["0%","-50%"] }} transition={{ repeat:Infinity, duration:24, ease:"linear" }}>
        {[...items,...items].map((item,i)=>(
          <div key={i} className="flex items-center gap-3 flex-shrink-0">
            <Zap size={10} style={{ color:R }} fill={R}/>
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase"
              style={{ color:"rgba(255,255,255,0.45)", fontFamily:"'Inter',sans-serif" }}>{item}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ── Services preview ───────────────────────────────────────────────────────*/
const SVCS_ALL = [
  { t:"Presales Support",       img:"https://images.unsplash.com/photo-1557804506-669a67965ba0?w=700&h=500&fit=crop&auto=format", col:R },
  { t:"Designing / Consultation",img:"https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&h=500&fit=crop&auto=format", col:T },
  { t:"Installation Service",   img:"https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700&h=500&fit=crop&auto=format", col:"#f97316" },
  { t:"Troubleshooting",        img:"https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=700&h=500&fit=crop&auto=format", col:"#8b5cf6" },
  { t:"On Call Solution",       img:"https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=700&h=500&fit=crop&auto=format", col:"#0ea5e9" },
  { t:"Maintenance / AMC / CMC",img:"https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=700&h=500&fit=crop&auto=format", col:"#10b981" },
];

function ServicesPreview() {
  const r = useRef(null);
  const v = useInView(r, { once:true });
  return (
    <section className="py-14" style={{ background:"#F7F9FC" }}>
      <div className={W}>
        <FadeUp className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <Tag>Our Services</Tag>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>
              Complete <span style={{ color:R }}>ELV Solutions</span>
            </h2>
          </div>
          <NavLink to="/services"
            className="flex items-center gap-1.5 text-sm font-bold px-5 py-2.5 rounded-xl"
            style={{ color:"white", background:T, fontFamily:"'Space Grotesk',sans-serif" }}
            onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.background="#244D63"; }}
            onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.background=T; }}>
            View All <ArrowRight size={14}/>
          </NavLink>
        </FadeUp>
        <div ref={r} className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {SVCS_ALL.map(({ t, img, col }, i) => (
            <motion.div key={t} initial={{ opacity:0, y:20 }} animate={v?{opacity:1,y:0}:{}}
              transition={{ duration:0.5, ease:[0.22,1,0.36,1], delay:i*0.07 }}
              className="group relative rounded-2xl overflow-hidden" style={{ height:240 }}>
              <ImageWithFallback src={img} alt={t}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"/>
              <div className="absolute inset-0" style={{ background:"linear-gradient(180deg,rgba(7,16,26,0.1) 0%,rgba(7,16,26,0.84) 100%)" }}/>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background:"rgba(7,16,26,0.18)" }}/>
              <div className="absolute top-0 left-0 right-0 h-[4px]" style={{ background:col }}/>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-bold text-white text-sm leading-tight" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{t}</h3>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2">
                  <NavLink to="/services"
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold px-3 py-1.5 rounded-lg"
                    style={{ background:col, color:"white", fontFamily:"'Space Grotesk',sans-serif" }}>
                    View More <ArrowRight size={10}/>
                  </NavLink>
                </div>
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow:`inset 0 0 0 2px ${col}66` }}/>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── About preview ──────────────────────────────────────────────────────────*/
function AboutPreview() {
  const r = useRef(null);
  const v = useInView(r, { once:true, margin:"-60px" });
  return (
    <section className="py-14 border-t" style={{ background:LG, borderColor:"#E4E9F2" }}>
      <div className={W}>
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <motion.div ref={r} initial={{ opacity:0, x:-32 }} animate={v?{opacity:1,x:0}:{}}
            transition={{ duration:0.72, ease:[0.22,1,0.36,1] }}>
            <div className="relative rounded-2xl overflow-hidden" style={{ height:340 }}>
              <ImageWithFallback src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=560&fit=crop" alt="TrustOn team"
                className="w-full h-full object-cover"/>
              <div className="absolute inset-0" style={{ background:"linear-gradient(135deg,rgba(27,58,74,0.38) 0%,transparent 60%)" }}/>
              <motion.div initial={{ opacity:0, scale:0.88 }} animate={v?{opacity:1,scale:1}:{}} transition={{ delay:0.55 }}
                className="absolute bottom-5 left-5 flex items-center gap-3 px-4 py-3 rounded-2xl"
                style={{ background:"rgba(255,255,255,0.97)", boxShadow:"0 6px 24px rgba(27,58,74,0.16)" }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background:T }}>
                  <Award size={16} style={{ color:R }}/>
                </div>
                <div>
                  <div className="text-xs font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>ISO 9001:2015</div>
                  <div className="text-[10px]" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>Quality Certified</div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity:0, scale:0.88 }} animate={v?{opacity:1,scale:1}:{}} transition={{ delay:0.7 }}
                className="absolute top-5 right-5 flex flex-col items-center justify-center rounded-2xl px-4 py-3"
                style={{ background:R, boxShadow:"0 6px 24px rgba(227,30,36,0.4)" }}>
                <div className="text-xl font-black text-white" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>5+</div>
                <div className="text-[10px] font-bold" style={{ color:"rgba(255,255,255,0.8)", fontFamily:"'Inter',sans-serif" }}>Years</div>
              </motion.div>
            </div>
          </motion.div>

          <FadeUp d={0.15}>
            <Tag>About TrustOn</Tag>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4"
              style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>
              Trusted Leader in <span style={{ color:R }}>Low Voltage</span> &amp; Security Solutions
            </h2>
            <p className="text-sm leading-relaxed mb-5" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>
              TrustOn Company specializes in designing, installing, and maintaining integrated systems that ensure safety, efficiency, and seamless connectivity for both residential and commercial environments.
            </p>
            <div className="grid grid-cols-2 gap-1.5 mb-7">
              {["CCTV Surveillance","Fire Alarm Systems","Access Control","Networking & IT","AV Systems","Intrusion Detection"].map(item=>(
                <CheckItem key={item} text={item}/>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <NavLink to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white text-sm"
                style={{ background:R, fontFamily:"'Space Grotesk',sans-serif", boxShadow:"0 6px 24px rgba(227,30,36,0.3)" }}>
                Read More <ArrowRight size={13}/>
              </NavLink>
              <NavLink to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm"
                style={{ border:`2px solid ${T}`, color:T, fontFamily:"'Space Grotesk',sans-serif" }}>
                Get In Touch
              </NavLink>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <Hero/>
      <Marquee/>
      <ServicesPreview/>
      <AboutPreview/>
      <TestimonialsBlock/>
      <CTABlock/>
    </>
  );
}
