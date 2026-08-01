import { useState, useEffect } from "react";
import { Outlet, NavLink, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, ArrowRight, MapPin, Mail, Linkedin, Twitter, Instagram, Youtube, Facebook } from "lucide-react";
import logoImg from "@/imports/Frame_1__3_-removebg-preview.png";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { R, T, LG, TXT, BODY, W } from "./shared";

/* ── Nav ──────────────────────────────────────────────────────────────────── */
const NAV_LINKS = [
  { label:"Home",      to:"/" },
  { label:"About",     to:"/about" },
  { label:"Services",  to:"/services" },
  { label:"Products",  to:"/products" },
  { label:"Projects",  to:"/projects" },
  { label:"Expertise", to:"/expertise" },
  { label:"Contact",   to:"/contact" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [location.pathname]);

  return (
    <>
      <motion.nav className="fixed top-0 inset-x-0 z-50"
        initial={{ y:-64, opacity:0 }} animate={{ y:0, opacity:1 }}
        transition={{ duration:0.6, ease:[0.22,1,0.36,1] }}
        style={{
          background:"rgba(255,255,255,0.97)", backdropFilter:"blur(20px)",
          borderBottom:"1px solid #E4E9F2", boxShadow:"0 2px 20px rgba(27,58,74,0.08)",
        }}>
        <div className={`${W} flex items-center justify-between h-[64px]`}>

          {/* Logo */}
          <NavLink to="/" className="flex-shrink-0">
            <ImageWithFallback src={logoImg} alt="TrustOn"
              style={{ height:42, width:"auto", display:"block" }}
              className="object-contain"/>
          </NavLink>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map(({ label, to }) => (
              <NavLink key={to} to={to}
                className="text-sm font-medium transition-colors duration-200 relative"
                style={({ isActive }) => ({
                  fontFamily:"'Inter',sans-serif",
                  color: isActive ? R : BODY,
                  fontWeight: isActive ? 700 : 500,
                })}>
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <motion.div layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
                        style={{ background: R }}/>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+917006514408"
              className="flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg transition-all"
              style={{ color: T, border:"1px solid #E4E9F2", fontFamily:"'Space Grotesk',sans-serif" }}
              onMouseEnter={e=>{ e.currentTarget.style.background = LG; }}
              onMouseLeave={e=>{ e.currentTarget.style.background = "transparent"; }}>
              <Phone size={13}/> Call Us
            </a>
            <NavLink to="/contact"
              className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-bold text-white"
              style={{ background:R, fontFamily:"'Space Grotesk',sans-serif", boxShadow:`0 4px 16px rgba(227,30,36,0.35)` }}
              onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.background="#c41a1f"; }}
              onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.background=R; }}>
              Contact Us <ArrowRight size={13}/>
            </NavLink>
          </div>

          <button onClick={()=>setOpen(!open)} className="lg:hidden p-2"
            style={{ color: TXT }}><Menu size={22}/></button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-40 flex flex-col pt-20 px-8 gap-4 lg:hidden"
            initial={{ opacity:0, x:"100%" }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:"100%" }}
            transition={{ duration:0.28 }} style={{ background:"white" }}>
            {NAV_LINKS.map(({ label, to }) => (
              <NavLink key={to} to={to} onClick={()=>setOpen(false)}
                className="text-xl font-bold border-b pb-4"
                style={({ isActive }) => ({
                  fontFamily:"'Space Grotesk',sans-serif",
                  color: isActive ? R : TXT,
                  borderColor:"#E4E9F2",
                })}>
                {label}
              </NavLink>
            ))}
            <NavLink to="/contact" onClick={()=>setOpen(false)}
              className="py-3.5 rounded-xl text-white text-center font-bold text-base"
              style={{ background:R, fontFamily:"'Space Grotesk',sans-serif" }}>
              Contact Us
            </NavLink>
            <button onClick={()=>setOpen(false)} className="absolute top-5 right-6" style={{ color:BODY }}>
              <X size={22}/>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Footer ───────────────────────────────────────────────────────────────── */
function Footer() {
  const svcs = ["Presales Support","Designing / Consultation","Installation Service","Troubleshooting","On Call Solution","Maintenance / AMC / CMC"];
  const lnks = NAV_LINKS;
  return (
    <footer style={{ background:"#07101A", borderTop:`3px solid ${R}` }}>
      <div className={`${W} pt-10 md:pt-14 pb-6`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1 text-center sm:text-left">
            <div className="mb-3">
              <div className="text-xl font-black tracking-tight" style={{ fontFamily:"'Space Grotesk',sans-serif", color:"white" }}>
                TRUS<span style={{ color:R }}>T</span>ON
              </div>
              <div className="text-[10px] font-semibold tracking-[0.2em] uppercase mt-0.5"
                style={{ color:"rgba(255,255,255,0.35)", fontFamily:"'Inter',sans-serif" }}>
                Think Tech, Trust Us
              </div>
            </div>
            <p className="text-xs leading-relaxed mb-4 mx-auto sm:mx-0 max-w-[260px]"
              style={{ color:"rgba(255,255,255,0.35)", fontFamily:"'Inter',sans-serif" }}>
              Smart, secure, and innovative Low Voltage &amp; Security System solutions for residential and commercial environments.
            </p>
            <div className="flex gap-2 justify-center sm:justify-start">
              {[Linkedin,Twitter,Instagram,Youtube,Facebook].map((Icon,i)=>(
                <a key={i} href="#"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
                  style={{ background:"rgba(255,255,255,0.06)", color:"rgba(255,255,255,0.38)" }}
                  onMouseEnter={e=>{ const el=e.currentTarget as HTMLElement; el.style.background=R; el.style.color="white"; }}
                  onMouseLeave={e=>{ const el=e.currentTarget as HTMLElement; el.style.background="rgba(255,255,255,0.06)"; el.style.color="rgba(255,255,255,0.38)"; }}>
                  <Icon size={13}/>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4"
              style={{ color:"rgba(255,255,255,0.28)", fontFamily:"'Inter',sans-serif" }}>Quick Links</h4>
            <ul className="space-y-2">
              {lnks.map(({ label, to }) => (
                <li key={to}>
                  <NavLink to={to} className="text-xs transition-colors"
                    style={{ color:"rgba(255,255,255,0.36)", fontFamily:"'Inter',sans-serif" }}
                    onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.color="white"; }}
                    onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.color="rgba(255,255,255,0.36)"; }}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="text-center sm:text-left">
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4"
              style={{ color:"rgba(255,255,255,0.28)", fontFamily:"'Inter',sans-serif" }}>Services</h4>
            <ul className="space-y-2">
              {svcs.map(s => (
                <li key={s}>
                  <NavLink to="/services" className="text-xs transition-colors"
                    style={{ color:"rgba(255,255,255,0.36)", fontFamily:"'Inter',sans-serif" }}
                    onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.color="white"; }}
                    onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.color="rgba(255,255,255,0.36)"; }}>
                    {s}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="text-center sm:text-left">
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4"
              style={{ color:"rgba(255,255,255,0.28)", fontFamily:"'Inter',sans-serif" }}>Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 justify-center sm:justify-start">
                <MapPin size={12} style={{ color:R, marginTop:2, flexShrink:0 }}/>
                <span className="text-[11px] leading-relaxed text-center sm:text-left"
                  style={{ color:"rgba(255,255,255,0.36)", fontFamily:"'Inter',sans-serif" }}>
                  Sidra Bypass, Jammu – 180017<br/>
                  Nowgam Bypass, Srinagar – 190019<br/>
                  K.P. Road, Anantnag – 192101
                </span>
              </li>
              <li className="flex items-start gap-2.5 justify-center sm:justify-start">
                <Phone size={12} style={{ color:R, marginTop:2, flexShrink:0 }}/>
                <div className="text-center sm:text-left">
                  {["+91-1943-147659","+91-7006514408","+91-7006514410"].map(p=>(
                    <a key={p} href={`tel:${p.replace(/-/g,"")}`} className="block text-[11px] leading-6"
                      style={{ color:"rgba(255,255,255,0.36)", fontFamily:"'Inter',sans-serif" }}
                      onMouseEnter={e=>((e.currentTarget as HTMLElement).style.color="white")}
                      onMouseLeave={e=>((e.currentTarget as HTMLElement).style.color="rgba(255,255,255,0.36)")}>{p}</a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5 justify-center sm:justify-start">
                <Mail size={12} style={{ color:R, marginTop:2, flexShrink:0 }}/>
                <div className="text-center sm:text-left">
                  {["trustonbuildingsystems@gmail.com","trustonllp@gmail.com","info@truston.co.in"].map(em=>(
                    <a key={em} href={`mailto:${em}`} className="block text-[11px] leading-5"
                      style={{ color:"rgba(255,255,255,0.36)", fontFamily:"'Inter',sans-serif" }}
                      onMouseEnter={e=>((e.currentTarget as HTMLElement).style.color="white")}
                      onMouseLeave={e=>((e.currentTarget as HTMLElement).style.color="rgba(255,255,255,0.36)")}>{em}</a>
                  ))}
                </div>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t pt-5 flex flex-col items-center gap-1.5 md:flex-row md:justify-between"
          style={{ borderColor:"rgba(255,255,255,0.06)" }}>
          <p className="text-[11px] text-center" style={{ color:"rgba(255,255,255,0.2)", fontFamily:"'Inter',sans-serif" }}>
            © 2025 TrustOn Company. All rights reserved.
          </p>
          <p className="text-[11px] text-center" style={{ color:"rgba(255,255,255,0.2)", fontFamily:"'Inter',sans-serif" }}>
            Designed and Developed by{" "}
            <span style={{ color:R, fontWeight:700 }}>Daneen Al Majaz IT Services</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ── Root layout ──────────────────────────────────────────────────────────── */
export function Root() {
  const location = useLocation();
  return (
    <div style={{ fontFamily:"'Inter',sans-serif" }}>
      <Nav/>
      <AnimatePresence mode="wait">
        <motion.main key={location.pathname}
          initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }}
          transition={{ duration:0.35, ease:[0.22,1,0.36,1] }}>
          <Outlet/>
        </motion.main>
      </AnimatePresence>
      <Footer/>
    </div>
  );
}
