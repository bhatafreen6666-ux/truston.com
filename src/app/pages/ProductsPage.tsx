import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle, Phone, Mail, ChevronRight, Star } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { R, T, LG, TXT, BODY, W, FadeUp, Tag, PageBanner, CTABlock } from "../shared";

/* ── Product Data ─────────────────────────────────────────────────────────── */
const PRODUCTS = [
  {
    name: "Hikvision IP Camera",
    brand: "Hikvision",
    cat: "CCTV",
    sub: "4MP · Night Vision · IP67",
    desc: "Industry-leading IP surveillance camera with ColorVu technology for full-color 24/7 imaging, deep learning analytics, and weatherproof IP67 housing.",
    img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=700&h=500&fit=crop&auto=format",
    col: R,
    specs: ["4MP / 8MP Resolution","ColorVu Full-Color Night","H.265+ Compression","IP67 Weatherproof","120dB WDR","Deep Learning Analytics"],
    badge: "Best Seller",
  },
  {
    name: "Honeywell Fire Panel",
    brand: "Honeywell",
    cat: "Fire Alarm",
    sub: "Addressable · 2-Loop · LCD",
    desc: "Intelligent 2-loop addressable fire alarm control panel with built-in LCD display, event logging, and full EN 54 compliance for commercial buildings.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&h=500&fit=crop&auto=format",
    col: "#f97316",
    specs: ["2-Loop Addressable","LCD Touchscreen","EN 54 Certified","99 Zone Display","Sounder & Relay Output","RS485 Integration"],
    badge: "Top Rated",
  },
  {
    name: "Cisco Managed Switch",
    brand: "Cisco",
    cat: "Networking",
    sub: "24-Port · PoE+ · Gigabit",
    desc: "Enterprise Cisco 24-port Gigabit PoE+ managed switch with advanced QoS, VLAN support, and cloud management — ideal for structured cabling deployments.",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700&h=500&fit=crop&auto=format",
    col: T,
    specs: ["24x Gigabit PoE+ Ports","370W PoE Budget","Layer 2/3 Managed","VLAN & QoS","Cisco DNA Center","Lifetime Warranty"],
    badge: null,
  },
  {
    name: "Ubiquiti Access Point",
    brand: "Ubiquiti",
    cat: "WiFi",
    sub: "Wi-Fi 6 · 4x4 MIMO · PoE",
    desc: "UniFi Wi-Fi 6 enterprise access point with 4x4 MIMO, WPA3 security, and seamless roaming — delivering high-density wireless coverage for any environment.",
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=700&h=500&fit=crop&auto=format",
    col: "#0ea5e9",
    specs: ["Wi-Fi 6 (802.11ax)","4x4 MIMO","WPA3 Security","Seamless Roaming","300+ Client Support","PoE Powered"],
    badge: "New Arrival",
  },
  {
    name: "ZKTeco Biometric Reader",
    brand: "ZKTeco",
    cat: "Access Control",
    sub: "Fingerprint · Card · PIN",
    desc: "Multi-modal ZKTeco access control terminal supporting fingerprint, RFID card, and PIN entry — with built-in camera and tamper alarm for high-security zones.",
    img: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=700&h=500&fit=crop&auto=format",
    col: "#10b981",
    specs: ["Fingerprint + Card + PIN","Built-in Camera","3,000 Fingerprint Capacity","TCP/IP & USB","Tamper Alarm","Time Attendance Function"],
    badge: null,
  },
  {
    name: "Paradox Alarm Panel",
    brand: "Paradox",
    cat: "Intrusion",
    sub: "8-Zone · GSM · Smart Alert",
    desc: "Professional 8-zone hybrid security panel with built-in GSM communicator, smartphone app integration, and voice alerts for residential and commercial use.",
    img: "https://images.unsplash.com/photo-1558618047-f4e70a4c3ab7?w=700&h=500&fit=crop&auto=format",
    col: "#ef4444",
    specs: ["8 Hybrid Zones","GSM/GPRS Built-in","Smartphone App","Voice Alerts","Anti-tamper Housing","Grade 2 Certified"],
    badge: null,
  },
  {
    name: "FAAC Boom Barrier",
    brand: "FAAC",
    cat: "Barriers",
    sub: "4m Arm · 24V · High Cycle",
    desc: "FAAC high-cycle boom barrier with 4-metre arm, brushless 24V motor, and loop detector compatibility — built for car parks, toll plazas, and gated communities.",
    img: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=700&h=500&fit=crop&auto=format",
    col: "#f59e0b",
    specs: ["4m Boom Arm","Brushless 24V Motor","4-sec Opening Time","10 Million Cycles","Loop Detector Ready","Manual Release Key"],
    badge: null,
  },
  {
    name: "Corning OS2 Fiber",
    brand: "Corning",
    cat: "Fiber",
    sub: "Single-Mode · LSZH · Armoured",
    desc: "Corning OS2 single-mode armoured optical fiber cable with LSZH jacket — engineered for underground and aerial installations with superior bend performance.",
    img: "https://images.unsplash.com/photo-1602526432604-029a709e131b?w=700&h=500&fit=crop&auto=format",
    col: "#06b6d4",
    specs: ["OS2 Single-Mode","Armoured LSZH Jacket","Underground & Aerial","Low Attenuation","Bend Insensitive","Per-metre / Drum Supply"],
    badge: null,
  },
  {
    name: "Bosch PA System",
    brand: "Bosch",
    cat: "Audio/Video",
    sub: "100V · Zoned · Emergency",
    desc: "Bosch 100V line public address and voice alarm system with zoned speaker routing, background music input, and EN 60849 emergency compliance.",
    img: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=700&h=500&fit=crop&auto=format",
    col: "#8b5cf6",
    specs: ["100V Line Architecture","Multi-Zone Routing","Emergency Voice Alarm","BGM & Paging Input","EN 60849 Compliant","Rack Mount Amplifier"],
    badge: null,
  },
  {
    name: "Hikvision NVR 16CH",
    brand: "Hikvision",
    cat: "CCTV",
    sub: "16CH · 4K · 8TB Ready",
    desc: "16-channel 4K network video recorder with H.265+ compression, deep learning event search, HDMI 4K output, and support for up to 8TB HDD storage.",
    img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=500&fit=crop&auto=format&sat=-20",
    col: R,
    specs: ["16 IP Camera Channels","4K HDMI Output","H.265+ Compression","8TB HDD Support","Smart Motion Detection","Remote Mobile Access"],
    badge: null,
  },
  {
    name: "Legrand Cat6A Panel",
    brand: "Legrand",
    cat: "Networking",
    sub: "24-Port · Shielded · 10GbE",
    desc: "24-port shielded Cat6A patch panel supporting 10 Gigabit Ethernet — pre-loaded with keystone jacks and colour-coded port labelling for neat rack installations.",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop&auto=format&sat=10",
    col: T,
    specs: ["24-Port 1U Rack","Cat6A Shielded","10GbE Support","Pre-loaded Keystones","Colour-coded Labels","EIA/TIA-568 Compliant"],
    badge: null,
  },
  {
    name: "Ajax Motion Detector",
    brand: "Ajax",
    cat: "Intrusion",
    sub: "Wireless · Pet Immune · 12m",
    desc: "Ajax wireless pet-immune PIR motion detector with 110° field of view, 12-metre range, tamper protection, and 7-year battery life — installs in minutes.",
    img: "https://images.unsplash.com/photo-1558618047-f4e70a4c3ab7?w=800&h=500&fit=crop&auto=format&sat=10",
    col: "#ef4444",
    specs: ["Wireless Jeweller Protocol","110° × 12m Coverage","Pet Immune (<25kg)","7-Year Battery","Tamper Protection","App-configurable"],
    badge: "New Arrival",
  },
];

const CATS = ["All","CCTV","Fire Alarm","Networking","WiFi","Access Control","Intrusion","Barriers","Fiber","Audio/Video"];
const PER_PAGE = 4;

const CAT_COL: Record<string,string> = {
  CCTV: R, "Fire Alarm":"#f97316", Networking:T, WiFi:"#0ea5e9",
  "Access Control":"#10b981", Intrusion:"#ef4444", Barriers:"#f59e0b",
  Fiber:"#06b6d4", "Audio/Video":"#8b5cf6",
};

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

/* ── Product Modal ────────────────────────────────────────────────────────── */
type Product = typeof PRODUCTS[number];

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:"", phone:"", email:"", qty:"1", message:"" });

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handle = (e: React.FormEvent) => { e.preventDefault(); setSent(true); };
  const col = product.col;

  return (
    <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      onClick={onClose}>
      <div className="absolute inset-0" style={{ background:"rgba(6,17,27,0.78)", backdropFilter:"blur(8px)" }}/>
      <motion.div className="relative w-full max-w-2xl rounded-3xl overflow-hidden"
        style={{ background:"white", boxShadow:"0 32px 80px rgba(6,17,27,0.38)", maxHeight:"90vh", overflowY:"auto" }}
        initial={{ opacity:0, scale:0.92, y:28 }} animate={{ opacity:1, scale:1, y:0 }}
        exit={{ opacity:0, scale:0.92, y:28 }} transition={{ duration:0.35, ease:[0.22,1,0.36,1] }}
        onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="relative h-48 flex-shrink-0">
          <ImageWithFallback src={product.img} alt={product.name} className="w-full h-full object-cover"/>
          <div className="absolute inset-0" style={{ background:"linear-gradient(180deg,rgba(6,17,27,0.18) 0%,rgba(6,17,27,0.88) 100%)" }}/>
          <div className="absolute top-0 left-0 right-0 h-1" style={{ background:col }}/>
          {product.badge && (
            <div className="absolute top-4 left-4">
              <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full"
                style={{ background:col, color:"white" }}>
                <Star size={9} fill="white"/> {product.badge}
              </span>
            </div>
          )}
          <button onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background:"rgba(255,255,255,0.15)", backdropFilter:"blur(6px)", color:"white" }}>
            <X size={15}/>
          </button>
          <div className="absolute bottom-4 left-6 right-12">
            <div className="text-[10px] font-bold uppercase tracking-wider mb-1"
              style={{ color:"rgba(255,255,255,0.55)", fontFamily:"'Inter',sans-serif" }}>
              {product.brand} · {product.cat}
            </div>
            <h2 className="text-xl font-black text-white leading-tight"
              style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{product.name}</h2>
            <span className="text-[10px] font-semibold" style={{ color:"rgba(255,255,255,0.6)", fontFamily:"'Inter',sans-serif" }}>{product.sub}</span>
          </div>
        </div>

        <div className="p-6">
          <p className="text-sm leading-relaxed mb-5" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>{product.desc}</p>

          {/* Specs */}
          <div className="mb-6">
            <h3 className="text-[10px] font-bold uppercase tracking-widest mb-3"
              style={{ color:"#94A3B8", fontFamily:"'Inter',sans-serif" }}>Key Specifications</h3>
            <div className="grid grid-cols-2 gap-2">
              {product.specs.map(s => (
                <div key={s} className="flex items-start gap-2">
                  <CheckCircle size={13} style={{ color:col, flexShrink:0, marginTop:2 }}/>
                  <span className="text-xs" style={{ color:TXT, fontFamily:"'Inter',sans-serif" }}>{s}</span>
                </div>
              ))}
            </div>
          </div>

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

          {/* Enquiry form */}
          <div className="rounded-2xl p-5" style={{ background:"#F7F9FC", border:"1px solid #E4E9F2" }}>
            <h3 className="text-sm font-bold mb-4" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>
              Enquire about <span style={{ color:col }}>{product.name}</span>
            </h3>
            {sent ? (
              <div className="flex flex-col items-center py-6 text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3" style={{ background:`${col}14` }}>
                  <CheckCircle size={24} style={{ color:col }}/>
                </div>
                <p className="text-sm font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>Enquiry Sent!</p>
                <p className="text-xs mt-1" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>Our team will reach you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handle} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" placeholder="Your name" required
                    value={form.name} onChange={e => setForm(f => ({ ...f, name:e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl text-xs outline-none"
                    style={{ background:"white", border:"1px solid #E4E9F2", color:TXT, fontFamily:"'Inter',sans-serif" }}
                    onFocus={e => { e.currentTarget.style.border=`1px solid ${col}`; }}
                    onBlur={e  => { e.currentTarget.style.border="1px solid #E4E9F2"; }}/>
                  <input type="tel" placeholder="Phone number" required
                    value={form.phone} onChange={e => setForm(f => ({ ...f, phone:e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl text-xs outline-none"
                    style={{ background:"white", border:"1px solid #E4E9F2", color:TXT, fontFamily:"'Inter',sans-serif" }}
                    onFocus={e => { e.currentTarget.style.border=`1px solid ${col}`; }}
                    onBlur={e  => { e.currentTarget.style.border="1px solid #E4E9F2"; }}/>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input type="email" placeholder="Email address" required
                    value={form.email} onChange={e => setForm(f => ({ ...f, email:e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl text-xs outline-none"
                    style={{ background:"white", border:"1px solid #E4E9F2", color:TXT, fontFamily:"'Inter',sans-serif" }}
                    onFocus={e => { e.currentTarget.style.border=`1px solid ${col}`; }}
                    onBlur={e  => { e.currentTarget.style.border="1px solid #E4E9F2"; }}/>
                  <input type="number" placeholder="Quantity" min="1"
                    value={form.qty} onChange={e => setForm(f => ({ ...f, qty:e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl text-xs outline-none"
                    style={{ background:"white", border:"1px solid #E4E9F2", color:TXT, fontFamily:"'Inter',sans-serif" }}
                    onFocus={e => { e.currentTarget.style.border=`1px solid ${col}`; }}
                    onBlur={e  => { e.currentTarget.style.border="1px solid #E4E9F2"; }}/>
                </div>
                <textarea rows={2} placeholder="Additional requirements or project details..."
                  value={form.message} onChange={e => setForm(f => ({ ...f, message:e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl text-xs outline-none resize-none"
                  style={{ background:"white", border:"1px solid #E4E9F2", color:TXT, fontFamily:"'Inter',sans-serif" }}
                  onFocus={e => { e.currentTarget.style.border=`1px solid ${col}`; }}
                  onBlur={e  => { e.currentTarget.style.border="1px solid #E4E9F2"; }}/>
                <button type="submit"
                  className="w-full py-3 rounded-xl font-bold text-white text-sm"
                  style={{ background:col, fontFamily:"'Space Grotesk',sans-serif", boxShadow:`0 6px 20px ${col}44` }}>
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

/* ── Products Page ────────────────────────────────────────────────────────── */
export function ProductsPage() {
  const [cat, setCat] = useState("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Product | null>(null);
  const r = useRef(null);
  const v = useInView(r);

  const filtered = cat === "All" ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const changeCat = (c: string) => { setCat(c); setPage(1); };
  const changePage = (p: number) => { setPage(p); window.scrollTo({ top:0, behavior:"smooth" }); };

  return (
    <>
      <PageBanner
        title={<>Our <span style={{ color:R }}>Products</span></>}
        sub="Product Range"
        img="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&h=600&fit=crop&auto=format"
        desc="We supply and install world-class security and low-voltage products from leading global brands — fully backed by our expert installation and AMC services."/>

      <section className="py-14" style={{ background:"#F7F9FC" }}>
        <div className={W}>
          <FadeUp className="mb-10">
            <Tag>Products</Tag>
            <h2 className="text-2xl md:text-3xl font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>
              Trusted <span style={{ color:R }}>Brands, Premium Quality</span>
            </h2>
            <p className="text-sm mt-3 max-w-xl" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>
              From Hikvision cameras to Honeywell fire panels — we source, supply, and install only certified products with full warranty support.
            </p>
          </FadeUp>

          {/* Brand trust bar */}
          <FadeUp d={0.1} className="flex flex-wrap gap-2 mb-8">
            {["Hikvision","Honeywell","Cisco","Ubiquiti","ZKTeco","Paradox","FAAC","Corning","Bosch","Legrand","Ajax"].map(b => (
              <span key={b} className="px-3 py-1.5 rounded-lg text-[11px] font-bold"
                style={{ background:"white", border:"1px solid #E4E9F2", color:BODY, fontFamily:"'Space Grotesk',sans-serif" }}>
                {b}
              </span>
            ))}
          </FadeUp>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {CATS.map(c => {
              const cc = CAT_COL[c] ?? T;
              return (
                <button key={c} onClick={() => changeCat(c)}
                  className="px-4 py-2 rounded-xl text-xs font-bold transition-all"
                  style={{
                    background: cat === c ? (c === "All" ? T : cc) : "white",
                    color: cat === c ? "white" : BODY,
                    border: `1px solid ${cat === c ? (c === "All" ? T : cc) : "#E4E9F2"}`,
                    fontFamily:"'Space Grotesk',sans-serif",
                  }}>
                  {c}
                  {c !== "All" && (
                    <span className="ml-1.5 opacity-60 text-[10px]">
                      ({PRODUCTS.filter(p => p.cat === c).length})
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Product grid */}
          <div ref={r} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {paginated.map((product, idx) => {
              const cc = CAT_COL[product.cat] ?? R;
              return (
                <motion.div key={`${product.name}-${idx}`}
                  initial={{ opacity:0, y:20 }} animate={v ? { opacity:1, y:0 } : {}}
                  transition={{ duration:0.45, ease:[0.22,1,0.36,1], delay:idx*0.05 }}
                  className="group rounded-2xl overflow-hidden flex flex-col cursor-pointer"
                  style={{ background:"white", border:"1px solid #E4E9F2",
                    boxShadow:"0 2px 12px rgba(27,58,74,0.06)", transition:"transform 0.22s, box-shadow 0.22s" }}
                  onMouseEnter={e=>{ const el=e.currentTarget as HTMLElement; el.style.transform="translateY(-4px)"; el.style.boxShadow="0 12px 32px rgba(27,58,74,0.12)"; }}
                  onMouseLeave={e=>{ const el=e.currentTarget as HTMLElement; el.style.transform="translateY(0)"; el.style.boxShadow="0 2px 12px rgba(27,58,74,0.06)"; }}>

                  {/* Image */}
                  <div className="relative overflow-hidden flex-shrink-0" style={{ height:160 }}>
                    <ImageWithFallback src={product.img} alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                    <div className="absolute inset-0"
                      style={{ background:"linear-gradient(180deg,rgba(7,16,26,0.06) 0%,rgba(7,16,26,0.6) 100%)" }}/>
                    <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background:cc }}/>
                    {product.badge && (
                      <div className="absolute top-2.5 left-3">
                        <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                          style={{ background:cc, color:"white" }}>
                          <Star size={8} fill="white"/> {product.badge}
                        </span>
                      </div>
                    )}
                    <div className="absolute top-2.5 right-3">
                      <span className="text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full"
                        style={{ background:"rgba(255,255,255,0.15)", color:"white", backdropFilter:"blur(6px)" }}>
                        {product.cat}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 flex flex-col flex-1">
                    <div className="text-[10px] font-bold uppercase tracking-wider mb-0.5"
                      style={{ color:"#94A3B8", fontFamily:"'Inter',sans-serif" }}>{product.brand}</div>
                    <h3 className="font-bold text-sm leading-tight mb-0.5"
                      style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>{product.name}</h3>
                    <p className="text-[10px] mb-3" style={{ color:"#94A3B8", fontFamily:"'Inter',sans-serif" }}>{product.sub}</p>
                    <p className="text-[11px] leading-relaxed mb-4 flex-1"
                      style={{ color:BODY, fontFamily:"'Inter',sans-serif",
                        display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>
                      {product.desc}
                    </p>
                    <button onClick={() => setSelected(product)}
                      className="flex items-center justify-center gap-1.5 text-[11px] font-bold py-2 rounded-xl w-full transition-all duration-200"
                      style={{ background:`${cc}14`, color:cc, border:`1px solid ${cc}33`, fontFamily:"'Space Grotesk',sans-serif" }}
                      onMouseEnter={e=>{ const el=e.currentTarget as HTMLElement; el.style.background=cc; el.style.color="white"; }}
                      onMouseLeave={e=>{ const el=e.currentTarget as HTMLElement; el.style.background=`${cc}14`; el.style.color=cc; }}>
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
                }}>← Prev</button>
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
                }}>Next →</button>
            </div>
          )}

          <p className="text-center text-xs mt-5" style={{ color:"#94A3B8", fontFamily:"'Inter',sans-serif" }}>
            Showing {(page-1)*PER_PAGE+1}–{Math.min(page*PER_PAGE, filtered.length)} of {filtered.length} products
          </p>
        </div>
      </section>

      <CTABlock/>

      <AnimatePresence>
        {selected && <ProductModal product={selected} onClose={() => setSelected(null)}/>}
      </AnimatePresence>
    </>
  );
}
