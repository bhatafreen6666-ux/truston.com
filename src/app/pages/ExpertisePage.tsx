import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, X, Phone, Mail, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { R, T, LG, TXT, BODY, W, FadeUp, Tag, PageBanner, CTABlock } from "../shared";

const EXPERTISE = [
  {
    l: "CCTV Surveillance",
    sub: "IP Cameras · Video Analytics · PTZ",
    desc: "End-to-end CCTV design and installation — IP cameras, NVR/DVR systems, video analytics, and 24/7 remote monitoring for complete site security.",
    img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=700&h=500&fit=crop&auto=format",
    col: R,
    features: ["IP & Analog Cameras","PTZ & Fixed","Video Analytics","NVR/DVR Systems"],
    details: ["HD & 4K IP Camera installation","Night vision & IR cameras","Remote mobile viewing","Motion detection alerts","ANPR / LPR systems","Video management software"],
  },
  {
    l: "Fire Alarm Systems",
    sub: "Detection · Suppression · Evacuation",
    desc: "Intelligent addressable fire alarm systems — fully compliant with international safety standards and engineered for rapid detection and alert.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&h=500&fit=crop&auto=format",
    col: "#f97316",
    features: ["Addressable Panels","Smoke Detectors","Sounders & Beacons","Suppression Systems"],
    details: ["Addressable & conventional panels","Smoke, heat & CO detectors","Manual call points","Voice evacuation systems","Fire suppression integration","BS/EN 54 compliance"],
  },
  {
    l: "Network Infrastructure",
    sub: "Wired & Wireless · LAN/WAN · Cabling",
    desc: "Robust wired and wireless network infrastructure — structured cabling, fiber backbone, LAN/WAN design engineered for speed and scalability.",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700&h=500&fit=crop&auto=format",
    col: T,
    features: ["Structured Cabling","LAN/WAN Design","Managed Switches","Network Security"],
    details: ["Cat6/Cat6A structured cabling","Fiber optic backbone","Rack & cabinet installation","Managed & unmanaged switches","VLAN & QoS configuration","Network monitoring & support"],
  },
  {
    l: "WiFi Solutions",
    sub: "Enterprise Wi-Fi · Coverage Planning · Mesh",
    desc: "Enterprise-grade Wi-Fi solutions with seamless coverage planning, mesh deployment, and management for high-density environments.",
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=700&h=500&fit=crop&auto=format",
    col: "#0ea5e9",
    features: ["Coverage Survey","Access Points","Mesh Networking","Wi-Fi Controllers"],
    details: ["Site survey & coverage planning","Indoor & outdoor APs","Mesh & roaming solutions","Wi-Fi 6 / 6E deployment","Captive portal & guest Wi-Fi","Centralized cloud management"],
  },
  {
    l: "Power Fencing",
    sub: "Perimeter Security · Detection · Deterrence",
    desc: "High-security electric perimeter fencing systems that deter, detect, and alert — providing reliable boundary protection for any facility.",
    img: "https://images.unsplash.com/photo-1570498839593-e565b39455fc?w=700&h=500&fit=crop&auto=format",
    col: "#e5b000",
    features: ["Electric Fencing","Perimeter Detection","Alarm Integration","Remote Monitoring"],
    details: ["High-voltage deterrent fencing","Zone-based perimeter detection","Integration with CCTV & alarms","Remote monitoring & alerts","Weatherproof energizer units","Compliant installation & testing"],
  },
  {
    l: "Audio / Video Systems",
    sub: "AV · Background Music · PA Systems",
    desc: "Complete audio and video solutions — from background music and public address to full boardroom AV and digital signage installations.",
    img: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=700&h=500&fit=crop&auto=format",
    col: "#8b5cf6",
    features: ["Background Music","PA Systems","Boardroom AV","Digital Signage"],
    details: ["BGM zoning & control","IP-based PA systems","Conference room AV setup","Video walls & displays","Digital signage networks","AMC & support contracts"],
  },
  {
    l: "Access Control Systems",
    sub: "Biometric · Card Access · Door Control",
    desc: "Layered access control using biometric readers, smart cards, PIN pads, and centralised management software to secure every entry point.",
    img: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=700&h=500&fit=crop&auto=format",
    col: "#10b981",
    features: ["Biometric Readers","Card Access","Door Controllers","Central Management"],
    details: ["Fingerprint & face recognition","RFID card & fob access","Electric locks & door controllers","Time-attendance integration","Multi-site central management","Visitor management system"],
  },
  {
    l: "Intrusion Alarm Systems",
    sub: "Motion · Door/Window · Smart Alerts",
    desc: "Intelligent intrusion detection with motion sensors, door and window contacts, and smart alert integration to deter and respond to unauthorized access.",
    img: "https://images.unsplash.com/photo-1558618047-f4e70a4c3ab7?w=700&h=500&fit=crop&auto=format",
    col: "#ef4444",
    features: ["PIR Motion Sensors","Door/Window Contacts","Alarm Panels","SMS/App Alerts"],
    details: ["PIR & dual-tech motion sensors","Magnetic door/window contacts","Grade 2/3 alarm panels","SMS, app & voice alerts","24/7 monitoring integration","False alarm prevention features"],
  },
  {
    l: "Barriers & Bollards",
    sub: "Vehicle Control · Boom Gates · Bollards",
    desc: "Vehicle access management through automatic boom barriers, rising bollards, and road blockers — protecting high-security entry and exit points.",
    img: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=700&h=500&fit=crop&auto=format",
    col: "#f59e0b",
    features: ["Boom Barriers","Rising Bollards","Road Blockers","ANPR Integration"],
    details: ["Automatic boom barriers","Hydraulic rising bollards","Road blocker systems","ANPR camera integration","Loop detector & remote control","High-cycle motor units"],
  },
  {
    l: "Optical Fiber Network",
    sub: "Underground & Overhead · OTDR · Splicing",
    desc: "High-bandwidth optical fiber network installations — both underground and overhead — including OTDR testing, fusion splicing, and end-to-end termination.",
    img: "https://images.unsplash.com/photo-1602526432604-029a709e131b?w=700&h=500&fit=crop&auto=format",
    col: "#06b6d4",
    features: ["Underground OFC","Overhead OFC","Fusion Splicing","OTDR Testing"],
    details: ["Underground duct & direct burial","Aerial/overhead OFC runs","Fusion splicing & termination","OTDR testing & certification","Fiber patch panel installation","End-to-end network hand-off"],
  },
];

function useInView(ref: React.RefObject<Element | null>) {
  const [v, setV] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return v;
}

/* ── Quote Modal ─────────────────────────────────────────────────────────── */
type ExpertiseItem = typeof EXPERTISE[number];

function QuoteModal({ item, onClose }: { item: ExpertiseItem; onClose: () => void }) {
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
      <motion.div className="relative w-full max-w-2xl rounded-3xl overflow-hidden max-h-[90vh] overflow-y-auto"
        initial={{ opacity:0, scale:0.92, y:24 }} animate={{ opacity:1, scale:1, y:0 }}
        exit={{ opacity:0, scale:0.92, y:24 }} transition={{ duration:0.35, ease:[0.22,1,0.36,1] }}
        style={{ background:"white", boxShadow:"0 32px 80px rgba(6,17,27,0.35)" }}
        onClick={e => e.stopPropagation()}>

        {/* Header image */}
        <div className="relative h-44 flex-shrink-0">
          <ImageWithFallback src={item.img} alt={item.l} className="w-full h-full object-cover"/>
          <div className="absolute inset-0" style={{ background:"linear-gradient(180deg,rgba(6,17,27,0.2) 0%,rgba(6,17,27,0.85) 100%)" }}/>
          <div className="absolute top-0 left-0 right-0 h-1" style={{ background:item.col }}/>
          <div className="absolute bottom-4 left-6 right-12">
            <span className="inline-block text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full mb-1.5"
              style={{ background:`${item.col}cc`, color:"white", backdropFilter:"blur(6px)" }}>{item.sub}</span>
            <h2 className="text-xl font-black text-white" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{item.l}</h2>
          </div>
          <button onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background:"rgba(255,255,255,0.15)", backdropFilter:"blur(6px)", color:"white" }}>
            <X size={15}/>
          </button>
        </div>

        <div className="p-6">
          {/* Description */}
          <p className="text-sm leading-relaxed mb-5" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>{item.desc}</p>

          {/* What's included */}
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color:"#94A3B8", fontFamily:"'Inter',sans-serif" }}>
              What&apos;s Included
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {item.details.map(d => (
                <div key={d} className="flex items-start gap-2">
                  <CheckCircle size={13} style={{ color:item.col, flexShrink:0, marginTop:2 }}/>
                  <span className="text-xs" style={{ color:TXT, fontFamily:"'Inter',sans-serif" }}>{d}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact shortcuts */}
          <div className="flex gap-3 mb-6">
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

          {/* Quick enquiry form */}
          <div className="rounded-2xl p-5" style={{ background:"#F7F9FC", border:"1px solid #E4E9F2" }}>
            <h3 className="text-sm font-bold mb-4" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>
              Quick Enquiry for <span style={{ color:item.col }}>{item.l}</span>
            </h3>
            {sent ? (
              <div className="flex flex-col items-center py-6 text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3" style={{ background:`${item.col}14` }}>
                  <CheckCircle size={24} style={{ color:item.col }}/>
                </div>
                <p className="text-sm font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>Enquiry Sent!</p>
                <p className="text-xs mt-1" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>Our team will reach you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handle} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { key:"name",  placeholder:"Your name",   type:"text" },
                    { key:"phone", placeholder:"Phone number", type:"tel" },
                  ].map(({ key, placeholder, type }) => (
                    <input key={key} type={type} placeholder={placeholder} required
                      value={(form as any)[key]} onChange={e => setForm(f => ({ ...f, [key]:e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-xl text-xs outline-none"
                      style={{ background:"white", border:"1px solid #E4E9F2", color:TXT, fontFamily:"'Inter',sans-serif" }}
                      onFocus={e => { e.currentTarget.style.border=`1px solid ${item.col}`; }}
                      onBlur={e  => { e.currentTarget.style.border="1px solid #E4E9F2"; }}/>
                  ))}
                </div>
                <input type="email" placeholder="Email address" required
                  value={form.email} onChange={e => setForm(f => ({ ...f, email:e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl text-xs outline-none"
                  style={{ background:"white", border:"1px solid #E4E9F2", color:TXT, fontFamily:"'Inter',sans-serif" }}
                  onFocus={e => { e.currentTarget.style.border=`1px solid ${item.col}`; }}
                  onBlur={e  => { e.currentTarget.style.border="1px solid #E4E9F2"; }}/>
                <textarea rows={2} placeholder="Describe your project or requirements..."
                  value={form.message} onChange={e => setForm(f => ({ ...f, message:e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl text-xs outline-none resize-none"
                  style={{ background:"white", border:"1px solid #E4E9F2", color:TXT, fontFamily:"'Inter',sans-serif" }}
                  onFocus={e => { e.currentTarget.style.border=`1px solid ${item.col}`; }}
                  onBlur={e  => { e.currentTarget.style.border="1px solid #E4E9F2"; }}/>
                <button type="submit"
                  className="w-full py-3 rounded-xl font-bold text-white text-sm"
                  style={{ background:item.col, fontFamily:"'Space Grotesk',sans-serif",
                    boxShadow:`0 6px 20px ${item.col}44` }}>
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const PER_PAGE = 4;

export function ExpertisePage() {
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<ExpertiseItem | null>(null);
  const r = useRef(null);
  const v = useInView(r);

  const totalPages = Math.ceil(EXPERTISE.length / PER_PAGE);
  const paginated = EXPERTISE.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const changePage = (p: number) => { setPage(p); window.scrollTo({ top: 0, behavior:"smooth" }); };

  return (
    <>
      <PageBanner
        title={<>What We <span style={{ color:R }}>Specialise In</span></>}
        sub="Our Expertise"
        img="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1400&h=600&fit=crop&auto=format"
        desc="Ten technology domains — delivered by certified professionals with five years of proven expertise in Low Voltage and Security Systems."/>

      <section className="py-14" style={{ background:"#F7F9FC" }}>
        <div className={W}>
          <FadeUp className="mb-12">
            <Tag>Our Expertise</Tag>
            <h2 className="text-2xl md:text-3xl font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>
              10 Areas of <span style={{ color:R }}>Deep Expertise</span>
            </h2>
            <p className="text-sm mt-3 max-w-xl" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>
              From surveillance and fire safety to fiber networks and smart access — we cover every low-voltage discipline under one roof.
            </p>
          </FadeUp>

          <div ref={r} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {paginated.map(({ l, sub, desc, img, col, features, details }, idx) => {
              const item = { l, sub, desc, img, col, features, details };
              return (
                <motion.div key={l}
                  initial={{ opacity:0, y:24 }} animate={v?{opacity:1,y:0}:{}}
                  transition={{ duration:0.5, ease:[0.22,1,0.36,1], delay:idx*0.055 }}
                  className="group rounded-2xl overflow-hidden flex flex-col"
                  style={{ background:"white", border:"1px solid #E4E9F2",
                    boxShadow:"0 2px 12px rgba(27,58,74,0.06)",
                    transition:"transform 0.22s, box-shadow 0.22s" }}
                  onMouseEnter={e=>{ const el=e.currentTarget as HTMLElement; el.style.transform="translateY(-4px)"; el.style.boxShadow=`0 12px 32px rgba(27,58,74,0.13)`; }}
                  onMouseLeave={e=>{ const el=e.currentTarget as HTMLElement; el.style.transform="translateY(0)"; el.style.boxShadow="0 2px 12px rgba(27,58,74,0.06)"; }}>

                  {/* image */}
                  <div className="relative overflow-hidden flex-shrink-0" style={{ height:170 }}>
                    <ImageWithFallback src={img} alt={l}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                    <div className="absolute inset-0"
                      style={{ background:"linear-gradient(180deg,rgba(7,16,26,0.08) 0%,rgba(7,16,26,0.72) 100%)" }}/>
                    <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background:col }}/>
                    <div className="absolute bottom-3 left-4 right-4">
                      <span className="inline-block text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full mb-1"
                        style={{ background:`${col}cc`, color:"white", fontFamily:"'Inter',sans-serif", backdropFilter:"blur(6px)" }}>
                        {sub}
                      </span>
                      <h3 className="font-bold text-white text-sm leading-tight"
                        style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{l}</h3>
                    </div>
                  </div>

                  {/* body */}
                  <div className="p-4 flex flex-col flex-1">
                    <p className="text-[11px] leading-relaxed mb-4 flex-1"
                      style={{ color:BODY, fontFamily:"'Inter',sans-serif",
                        display:"-webkit-box", WebkitLineClamp:3, WebkitBoxOrient:"vertical", overflow:"hidden" }}>
                      {desc}
                    </p>
                    {/* feature dots */}
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mb-4">
                      {features.map(f => (
                        <div key={f} className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background:col }}/>
                          <span className="text-[10px]" style={{ color:TXT, fontFamily:"'Inter',sans-serif" }}>{f}</span>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => setSelected(item)}
                      className="flex items-center justify-center gap-1.5 text-[11px] font-bold py-2 rounded-xl w-full transition-all duration-200"
                      style={{ background:`${col}14`, color:col, border:`1px solid ${col}33`, fontFamily:"'Space Grotesk',sans-serif" }}
                      onMouseEnter={e=>{ const el=e.currentTarget as HTMLElement; el.style.background=col; el.style.color="white"; }}
                      onMouseLeave={e=>{ const el=e.currentTarget as HTMLElement; el.style.background=`${col}14`; el.style.color=col; }}>
                      Get a Quote <ChevronRight size={11}/>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10 flex-wrap">
              <button onClick={() => changePage(page - 1)} disabled={page === 1}
                className="px-4 py-2 rounded-xl text-xs font-bold transition-all"
                style={{
                  background: page === 1 ? "#F0F4F8" : "white",
                  color: page === 1 ? "#CBD5E1" : T,
                  border: `1px solid ${page === 1 ? "#E4E9F2" : T}`,
                  fontFamily:"'Space Grotesk',sans-serif",
                  cursor: page === 1 ? "not-allowed" : "pointer",
                }}>
                ← Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => changePage(p)}
                  className="w-9 h-9 rounded-xl text-xs font-bold transition-all"
                  style={{
                    background: p === page ? R : "white",
                    color: p === page ? "white" : TXT,
                    border: `1px solid ${p === page ? R : "#E4E9F2"}`,
                    fontFamily:"'Space Grotesk',sans-serif",
                    boxShadow: p === page ? `0 4px 14px rgba(227,30,36,0.35)` : "none",
                  }}
                  onMouseEnter={e=>{ if(p!==page){ const el=e.currentTarget as HTMLElement; el.style.background=LG; } }}
                  onMouseLeave={e=>{ if(p!==page){ const el=e.currentTarget as HTMLElement; el.style.background="white"; } }}>
                  {p}
                </button>
              ))}
              <button onClick={() => changePage(page + 1)} disabled={page === totalPages}
                className="px-4 py-2 rounded-xl text-xs font-bold transition-all"
                style={{
                  background: page === totalPages ? "#F0F4F8" : "white",
                  color: page === totalPages ? "#CBD5E1" : T,
                  border: `1px solid ${page === totalPages ? "#E4E9F2" : T}`,
                  fontFamily:"'Space Grotesk',sans-serif",
                  cursor: page === totalPages ? "not-allowed" : "pointer",
                }}>
                Next →
              </button>
            </div>
          )}

          <p className="text-center text-xs mt-5" style={{ color:"#94A3B8", fontFamily:"'Inter',sans-serif" }}>
            Showing {(page-1)*PER_PAGE+1}–{Math.min(page*PER_PAGE, EXPERTISE.length)} of {EXPERTISE.length} expertise areas
          </p>
        </div>
      </section>

      <CTABlock/>

      {/* Quote Modal */}
      <AnimatePresence>
        {selected && <QuoteModal item={selected} onClose={() => setSelected(null)}/>}
      </AnimatePresence>
    </>
  );
}
