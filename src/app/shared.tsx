import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { Star, CheckCircle, ChevronRight, X, Phone, Mail } from "lucide-react";

export const R    = "#E31E24";
export const T    = "#1B3A4A";
export const LG   = "#F0F4F8";
export const TXT  = "#0F172A";
export const BODY = "#475569";
export const W    = "max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16";

/* ── StatCell ─────────────────────────────────────────────────────────────── */
export function StatCell({ n, label, light = false }: { n: string; label: string; light?: boolean }) {
  const ref = useRef(null);
  const on  = useInView(ref, { once: true });
  const num = parseInt(n.replace(/\D/g, ""));
  const suf = n.replace(/[0-9]/g, "");
  const [v, setV] = useState("0");
  useEffect(() => {
    if (!on) return;
    const dur = 1400, t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / dur, 1);
      setV(Math.round((1 - (1 - p) ** 3) * num) + suf);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [on]);
  return (
    <div ref={ref} className="text-center">
      <div className="text-2xl font-black" style={{ color: R, fontFamily: "'Space Grotesk',sans-serif" }}>{v}</div>
      <div className="text-[11px] mt-0.5 font-medium"
        style={{ color: light ? "rgba(255,255,255,0.6)" : BODY, fontFamily: "'Inter',sans-serif" }}>{label}</div>
    </div>
  );
}

/* ── FadeUp ───────────────────────────────────────────────────────────────── */
export function FadeUp({ children, d = 0, className = "" }: { children: React.ReactNode; d?: number; className?: string }) {
  const r = useRef(null);
  const v = useInView(r, { once: true, margin: "-40px" });
  return (
    <motion.div ref={r} className={className}
      initial={{ opacity: 0, y: 24 }} animate={v ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: d }}>
      {children}
    </motion.div>
  );
}

/* ── Tag ──────────────────────────────────────────────────────────────────── */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 mb-4">
      <div className="w-5 h-[2px] rounded-full" style={{ background: R }} />
      <span className="text-[10px] font-bold tracking-[0.25em] uppercase"
        style={{ color: R, fontFamily: "'Inter',sans-serif" }}>{children}</span>
      <div className="w-5 h-[2px] rounded-full" style={{ background: R }} />
    </div>
  );
}

/* ── PageBanner ───────────────────────────────────────────────────────────── */
export function PageBanner({ title, sub, img, desc }: {
  title: React.ReactNode; sub: string; img: string; desc?: string;
}) {
  return (
    <div className="relative overflow-hidden" style={{ minHeight: 240, paddingTop: 64 }}>
      <img src={img} alt="" className="absolute inset-0 w-full h-full object-cover"/>
      <div className="absolute inset-0" style={{ background:"linear-gradient(135deg,rgba(7,16,26,0.92) 0%,rgba(27,58,74,0.75) 60%,rgba(227,30,36,0.18) 100%)" }}/>
      <div className="absolute inset-0" style={{ background:"radial-gradient(ellipse 80% 60% at 20% 50%,rgba(27,58,74,0.6) 0%,transparent 70%)" }}/>
      <motion.div className="absolute -top-10 right-20 w-72 h-72 rounded-full pointer-events-none"
        style={{ background:R, filter:"blur(90px)", opacity:0.12 }}
        animate={{ scale:[1,1.15,1], opacity:[0.1,0.18,0.1] }}
        transition={{ repeat:Infinity, duration:4, ease:"easeInOut" }}/>
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <svg width="100%" height="100%">
          <defs><pattern id="pg" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0L0 0 0 40" fill="none" stroke="white" strokeWidth="0.6"/>
          </pattern></defs>
          <rect width="100%" height="100%" fill="url(#pg)"/>
        </svg>
      </div>
      {/* centered on mobile, left-aligned on desktop */}
      <div className={`${W} relative z-10 flex flex-col justify-center py-8 md:py-14 items-center md:items-start text-center md:text-left`}>
        <motion.div initial={{ opacity:0, x:-16 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.1, duration:0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border mb-4"
          style={{ borderColor:"rgba(227,30,36,0.45)", background:"rgba(227,30,36,0.12)", backdropFilter:"blur(8px)" }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background:R }}/>
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase"
            style={{ color:"#ff9999", fontFamily:"'Inter',sans-serif" }}>{sub}</span>
        </motion.div>
        <motion.h1 initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2, duration:0.6, ease:[0.22,1,0.36,1] }}
          className="font-black text-white mb-3 leading-tight"
          style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"clamp(1.6rem,4.5vw,3.2rem)" }}>
          {title}
        </motion.h1>
        {desc && (
          <motion.p initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.35, duration:0.55 }}
            className="text-sm leading-relaxed max-w-xl"
            style={{ color:"rgba(255,255,255,0.55)", fontFamily:"'Inter',sans-serif" }}>
            {desc}
          </motion.p>
        )}
        <motion.div initial={{ width:0 }} animate={{ width:60 }} transition={{ delay:0.5, duration:0.6 }}
          className="h-1 rounded-full mt-4 mx-auto md:mx-0" style={{ background:R }}/>
      </div>
    </div>
  );
}

/* ── SectionHeader ────────────────────────────────────────────────────────── */
export function SectionHeader({ tag, title, href, linkLabel = "View All" }: {
  tag: string; title: React.ReactNode; href?: string; linkLabel?: string;
}) {
  return (
    <FadeUp className="flex flex-wrap items-end justify-between gap-4 mb-8 text-center md:text-left">
      <div className="w-full md:w-auto flex flex-col items-center md:items-start">
        <Tag>{tag}</Tag>
        <h2 className="text-2xl md:text-4xl font-bold"
          style={{ fontFamily: "'Space Grotesk',sans-serif", color: TXT }}>{title}</h2>
      </div>
      {href && (
        <a href={href}
          className="flex items-center gap-1.5 text-sm font-bold px-5 py-2.5 rounded-xl transition-all"
          style={{ color: "white", background: T, fontFamily: "'Space Grotesk',sans-serif" }}
          onMouseEnter={e => (e.currentTarget.style.background = "#244D63")}
          onMouseLeave={e => (e.currentTarget.style.background = T)}>
          {linkLabel} <ChevronRight size={14} />
        </a>
      )}
    </FadeUp>
  );
}

/* ── TESTI data ───────────────────────────────────────────────────────────── */
export const TESTI = [
  { n:"Dr. R.K. Sharma",   role:"Chief Engineer, AIIMS Jammu",              q:"TRUSTON delivered a world-class surveillance and fire protection system — on time and to the highest standards.", s:5 },
  { n:"Mr. Arjun Mehra",   role:"GM Operations, Four Points by Sheraton",    q:"The integrated BMS transformed our property. Energy savings exceeded projections by 22% in the first year.", s:5 },
  { n:"Prof. S.A. Mir",    role:"Director of Infrastructure, NIT Srinagar",  q:"From fiber backbone to campus-wide networking, TRUSTON executed flawlessly across multiple phases.", s:5 },
  { n:"Ms. Priya Kapoor",  role:"Facilities Head, ESIC Hospital",            q:"Their AMC team is incredibly responsive. Zero downtime on our security systems since handover.", s:5 },
  { n:"Mr. Vikram Singh",  role:"GM Projects, Royal Springs Golf Resort",    q:"Seamless project management from design to commissioning. TRUSTON is our go-to ELV partner.", s:5 },
  { n:"Dr. Aditi Sharma",  role:"IT Director, Physics Wallah Campus",        q:"The structured cabling and Wi-Fi deployment was completed ahead of schedule with zero disruption.", s:5 },
];

/* ── Testimonials block (reusable) ───────────────────────────────────────── */
export function TestimonialsBlock() {
  const [page, setPage] = useState(0);
  const total = Math.ceil(TESTI.length / 3);
  const visible = TESTI.slice(page * 3, page * 3 + 3);
  return (
    <section className="py-10 md:py-14 border-t" style={{ background: LG, borderColor:"#E4E9F2" }}>
      <div className={W}>
        <FadeUp className="mb-8 text-center md:text-left">
          <Tag>Testimonials</Tag>
          <h2 className="text-2xl md:text-3xl font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>
            What Clients <span style={{ color:R }}>Say About Us</span>
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((t, i) => (
            <motion.div key={`${page}-${i}`}
              initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
              transition={{ duration:0.4, delay:i*0.08 }}
              className="rounded-2xl p-6 flex flex-col"
              style={{ background:"white", border:"1px solid #E4E9F2", boxShadow:"0 4px 20px rgba(27,58,74,0.07)" }}>
              <div className="flex gap-1 mb-4">
                {Array.from({length:t.s}).map((_,j)=><Star key={j} size={13} fill={R} style={{ color:R }}/>)}
              </div>
              <p className="text-sm leading-relaxed italic mb-5 flex-1"
                style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>"{t.q}"</p>
              <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor:"#E4E9F2" }}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background:T }}>
                  <span className="text-xs font-black text-white" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{t.n.charAt(0)}</span>
                </div>
                <div>
                  <div className="text-xs font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>{t.n}</div>
                  <div className="text-[10px] mt-0.5" style={{ color:"#94A3B8", fontFamily:"'Inter',sans-serif" }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* arrows + dots below cards */}
        <div className="flex items-center justify-center gap-4 mt-7">
          <button onClick={()=>setPage(p=>(p-1+total)%total)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
            style={{ border:`2px solid ${T}`, color:T }}
            onMouseEnter={e=>{ const el=e.currentTarget as HTMLElement; el.style.background=T; el.style.color="white"; }}
            onMouseLeave={e=>{ const el=e.currentTarget as HTMLElement; el.style.background="transparent"; el.style.color=T; }}>
            <ChevronRight size={16} style={{ transform:"rotate(180deg)" }}/>
          </button>
          <div className="flex gap-2">
            {Array.from({length:total}).map((_,i)=>(
              <button key={i} onClick={()=>setPage(i)}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{ width:i===page?28:7, background:i===page?R:"#CBD5E1" }}/>
            ))}
          </div>
          <button onClick={()=>setPage(p=>(p+1)%total)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
            style={{ border:`2px solid ${T}`, color:T }}
            onMouseEnter={e=>{ const el=e.currentTarget as HTMLElement; el.style.background=T; el.style.color="white"; }}
            onMouseLeave={e=>{ const el=e.currentTarget as HTMLElement; el.style.background="transparent"; el.style.color=T; }}>
            <ChevronRight size={16}/>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── CTA block (reusable) ─────────────────────────────────────────────────── */
export function CTABlock() {
  return (
    <section className="relative py-12 md:py-20 overflow-hidden" style={{ background:T }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.05]">
        <svg width="100%" height="100%">
          <defs><pattern id="g2" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0L0 0 0 48" fill="none" stroke="white" strokeWidth="0.6"/>
          </pattern></defs>
          <rect width="100%" height="100%" fill="url(#g2)"/>
        </svg>
      </div>
      <div className="absolute -top-32 right-0 w-80 h-80 rounded-full opacity-[0.18] pointer-events-none"
        style={{ background:R, filter:"blur(60px)" }}/>
      <div className={`${W} relative z-10 text-center`}>
        <FadeUp>
          <Tag>Get Started</Tag>
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4"
            style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
            Let&apos;s Build Smarter<br/>
            <span style={{ color:R }}>Infrastructure Together.</span>
          </h2>
          <p className="text-sm mb-8 max-w-md mx-auto"
            style={{ color:"rgba(255,255,255,0.52)", fontFamily:"'Inter',sans-serif" }}>
            Planning a new project or upgrading an existing facility? TrustOn delivers secure, scalable, future-ready solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact"
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white"
              style={{ background:R, fontFamily:"'Space Grotesk',sans-serif", boxShadow:`0 8px 32px rgba(227,30,36,0.45)` }}
              onMouseEnter={e=>(e.currentTarget.style.background="#c41a1f")}
              onMouseLeave={e=>(e.currentTarget.style.background=R)}>
              Contact Us
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ── CheckItem ────────────────────────────────────────────────────────────── */
export function CheckItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 py-1.5">
      <CheckCircle size={13} style={{ color:R, flexShrink:0 }}/>
      <span className="text-[11px] font-medium" style={{ color:TXT, fontFamily:"'Inter',sans-serif" }}>{text}</span>
    </div>
  );
}

/* ── Shared QuoteModal ────────────────────────────────────────────────────── */
export function QuoteModal({ title, col = R, onClose }: {
  title: string; col?: string; onClose: () => void;
}) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:"", phone:"", email:"", message:"" });

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handle = (e: React.FormEvent) => { e.preventDefault(); setSent(true); };

  return (
    <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      onClick={onClose}>
      <div className="absolute inset-0" style={{ background:"rgba(6,17,27,0.75)", backdropFilter:"blur(8px)" }}/>
      <motion.div className="relative w-full max-w-md rounded-3xl overflow-hidden"
        style={{ background:"white", boxShadow:"0 32px 80px rgba(6,17,27,0.35)", maxHeight:"90vh", overflowY:"auto" }}
        initial={{ opacity:0, scale:0.92, y:24 }} animate={{ opacity:1, scale:1, y:0 }}
        exit={{ opacity:0, scale:0.92, y:24 }} transition={{ duration:0.35, ease:[0.22,1,0.36,1] }}
        onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor:"#E4E9F2" }}>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest mb-0.5"
              style={{ color:"#94A3B8", fontFamily:"'Inter',sans-serif" }}>Get a Quote</div>
            <h2 className="text-base font-black" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>
              <span style={{ color:col }}>{title}</span>
            </h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background:LG, color:BODY }}>
            <X size={15}/>
          </button>
        </div>

        <div className="p-6">
          {/* Quick contact */}
          <div className="flex gap-3 mb-5">
            <a href="tel:+917006514408"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold flex-1 justify-center"
              style={{ background:LG, color:T, border:"1px solid #E4E9F2", fontFamily:"'Space Grotesk',sans-serif" }}>
              <Phone size={13}/> Call Us
            </a>
            <a href="mailto:info@truston.co.in"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold flex-1 justify-center"
              style={{ background:LG, color:T, border:"1px solid #E4E9F2", fontFamily:"'Space Grotesk',sans-serif" }}>
              <Mail size={13}/> Email Us
            </a>
          </div>

          {sent ? (
            <div className="flex flex-col items-center py-8 text-center">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-3" style={{ background:`${col}14` }}>
                <CheckCircle size={28} style={{ color:col }}/>
              </div>
              <p className="text-sm font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>Enquiry Sent!</p>
              <p className="text-xs mt-1" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>Our team will reach you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handle} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { key:"name",  ph:"Your name",    type:"text" },
                  { key:"phone", ph:"Phone number",  type:"tel" },
                ].map(({ key, ph, type }) => (
                  <input key={key} type={type} placeholder={ph} required
                    value={(form as any)[key]} onChange={e => setForm(f => ({ ...f, [key]:e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl text-xs outline-none"
                    style={{ background:LG, border:"1px solid #E4E9F2", color:TXT, fontFamily:"'Inter',sans-serif" }}
                    onFocus={e => { e.currentTarget.style.border=`1px solid ${col}`; e.currentTarget.style.background="white"; }}
                    onBlur={e  => { e.currentTarget.style.border="1px solid #E4E9F2"; e.currentTarget.style.background=LG; }}/>
                ))}
              </div>
              <input type="email" placeholder="Email address" required
                value={form.email} onChange={e => setForm(f => ({ ...f, email:e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl text-xs outline-none"
                style={{ background:LG, border:"1px solid #E4E9F2", color:TXT, fontFamily:"'Inter',sans-serif" }}
                onFocus={e => { e.currentTarget.style.border=`1px solid ${col}`; e.currentTarget.style.background="white"; }}
                onBlur={e  => { e.currentTarget.style.border="1px solid #E4E9F2"; e.currentTarget.style.background=LG; }}/>
              <textarea rows={3} placeholder="Describe your project or requirements..."
                value={form.message} onChange={e => setForm(f => ({ ...f, message:e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl text-xs outline-none resize-none"
                style={{ background:LG, border:"1px solid #E4E9F2", color:TXT, fontFamily:"'Inter',sans-serif" }}
                onFocus={e => { e.currentTarget.style.border=`1px solid ${col}`; e.currentTarget.style.background="white"; }}
                onBlur={e  => { e.currentTarget.style.border="1px solid #E4E9F2"; e.currentTarget.style.background=LG; }}/>
              <button type="submit"
                className="w-full py-3 rounded-xl font-bold text-white text-sm"
                style={{ background:col, fontFamily:"'Space Grotesk',sans-serif", boxShadow:`0 6px 20px ${col}44` }}>
                Send Enquiry
              </button>
              <p className="text-center text-[10px]" style={{ color:"#94A3B8", fontFamily:"'Inter',sans-serif" }}>
                We respond within 24 hours · Free site assessment
              </p>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── useQuoteModal hook ────────────────────────────────────────────────────── */
export function QuoteModalWrapper({ title, col, children }: {
  title: string; col?: string; children: (open: () => void) => React.ReactNode;
}) {
  const [show, setShow] = useState(false);
  return (
    <>
      {children(() => setShow(true))}
      <AnimatePresence>
        {show && <QuoteModal title={title} col={col} onClose={() => setShow(false)}/>}
      </AnimatePresence>
    </>
  );
}
