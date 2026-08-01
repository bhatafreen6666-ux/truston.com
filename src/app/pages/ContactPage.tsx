import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { R, T, TXT, BODY, W, FadeUp, Tag, PageBanner } from "../shared";

export function ContactPage() {
  return (
    <>
      <PageBanner
        title={<>Get In <span style={{ color:R }}>Touch</span></>}
        sub="Contact Us"
        img="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1400&h=600&fit=crop"
        desc="We're here to help. Reach out to our team at any of our offices — we respond within 24 hours."/>

      <section className="py-14" style={{ background:"#F7F9FC" }}>
        <div className={W}>

          <FadeUp className="mb-10 text-center md:text-left">
            <Tag>Our Offices</Tag>
            <h2 className="text-2xl md:text-3xl font-bold"
              style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>
              TrustOn Building <span style={{ color:R }}>Systems LLP</span>
            </h2>
            <p className="text-sm mt-2 max-w-xl" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>
              Headquartered in Jammu with branch offices across Jammu &amp; Kashmir — always close to you.
            </p>
          </FadeUp>

          {/* Office cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {[
              { label:"Head Office",              lines:["H/O: Sidra Bypass","Jammu – 180017","Jammu & Kashmir"] },
              { label:"Branch Office – Srinagar", lines:["South City 2nd Floor","Nowgam Bypass","Srinagar – 190019"] },
              { label:"Branch Office – Anantnag", lines:["K.P. Road","Anantnag – 192101","Jammu & Kashmir"] },
            ].map(({ label, lines }, i) => (
              <motion.div key={label}
                initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
                transition={{ duration:0.45, ease:[0.22,1,0.36,1], delay:i*0.08 }}
                className="flex items-start gap-4 p-5 rounded-2xl"
                style={{ background:"white", border:"1px solid #E4E9F2", boxShadow:"0 2px 12px rgba(27,58,74,0.06)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background:`${R}14` }}>
                  <MapPin size={16} style={{ color:R }}/>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider mb-1"
                    style={{ color:"#94A3B8", fontFamily:"'Inter',sans-serif" }}>{label}</div>
                  {lines.map(l => (
                    <div key={l} className="text-sm font-medium leading-relaxed"
                      style={{ color:TXT, fontFamily:"'Space Grotesk',sans-serif" }}>{l}</div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Phone + Email + Hours */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

            <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
              transition={{ duration:0.45, ease:[0.22,1,0.36,1], delay:0.24 }}
              className="flex items-start gap-4 p-5 rounded-2xl"
              style={{ background:"white", border:"1px solid #E4E9F2", boxShadow:"0 2px 12px rgba(27,58,74,0.06)" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background:`${R}14` }}>
                <Phone size={16} style={{ color:R }}/>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider mb-1"
                  style={{ color:"#94A3B8", fontFamily:"'Inter',sans-serif" }}>Phone</div>
                {["+91-1943-147659","+91-7006514408","+91-7006514410"].map(p => (
                  <a key={p} href={`tel:${p.replace(/-/g,"")}`}
                    className="block text-sm font-semibold leading-7 hover:underline"
                    style={{ color:TXT, fontFamily:"'Space Grotesk',sans-serif" }}>{p}</a>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
              transition={{ duration:0.45, ease:[0.22,1,0.36,1], delay:0.3 }}
              className="flex items-start gap-4 p-5 rounded-2xl"
              style={{ background:"white", border:"1px solid #E4E9F2", boxShadow:"0 2px 12px rgba(27,58,74,0.06)" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background:`${R}14` }}>
                <Mail size={16} style={{ color:R }}/>
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider mb-1"
                  style={{ color:"#94A3B8", fontFamily:"'Inter',sans-serif" }}>Email</div>
                {["trustonbuildingsystems@gmail.com","trustonllp@gmail.com","info@truston.co.in"].map(em => (
                  <a key={em} href={`mailto:${em}`}
                    className="block text-xs font-semibold leading-6 hover:underline truncate"
                    style={{ color:TXT, fontFamily:"'Space Grotesk',sans-serif" }}>{em}</a>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
              transition={{ duration:0.45, ease:[0.22,1,0.36,1], delay:0.36 }}
              className="p-5 rounded-2xl"
              style={{ background:T }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background:"rgba(255,255,255,0.1)" }}>
                  <Clock size={16} style={{ color:R }}/>
                </div>
                <h3 className="font-bold text-white text-sm" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
                  Business Hours
                </h3>
              </div>
              {[
                ["Sun – Thu","8:00 AM – 6:00 PM"],
                ["Friday","8:00 AM – 12:00 PM"],
                ["Saturday","Closed"],
              ].map(([d,h]) => (
                <div key={d} className="flex items-center justify-between py-2 border-b last:border-0"
                  style={{ borderColor:"rgba(255,255,255,0.1)" }}>
                  <span className="text-xs" style={{ color:"rgba(255,255,255,0.55)", fontFamily:"'Inter',sans-serif" }}>{d}</span>
                  <span className="text-xs font-bold" style={{ color:"white", fontFamily:"'Space Grotesk',sans-serif" }}>{h}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Map — full width */}
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
            transition={{ duration:0.5, ease:[0.22,1,0.36,1], delay:0.42 }}
            className="rounded-2xl overflow-hidden"
            style={{ border:"1px solid #E4E9F2", boxShadow:"0 4px 24px rgba(27,58,74,0.08)", height:340 }}>
            <iframe
              title="TrustOn Head Office"
              width="100%" height="100%"
              style={{ border:0, display:"block" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Sidra+Bypass+Jammu+180017+Jammu+Kashmir+India&output=embed&z=14"/>
          </motion.div>

        </div>
      </section>
    </>
  );
}
