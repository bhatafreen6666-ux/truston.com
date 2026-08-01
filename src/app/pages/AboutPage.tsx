import { motion } from "motion/react";
import { Zap, Award, Clock, Users, TrendingUp, FolderOpen, Star, HardHat } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { R, T, LG, TXT, BODY, W, FadeUp, Tag, PageBanner, CTABlock } from "../shared";

const values = [
  { Icon:Award,      t:"Quality First",       d:"Premium-grade equipment and certified installation on every project, no exceptions." },
  { Icon:Clock,      t:"Timely Delivery",     d:"Disciplined project management ensures we meet every deadline without compromise." },
  { Icon:Users,      t:"Long-term Support",   d:"Comprehensive AMC programs and 24/7 support keep your systems at peak performance." },
  { Icon:TrendingUp, t:"Custom Solutions",    d:"Every solution is tailored to your specific site, budget, and operational requirements." },
];

export function AboutPage() {
  return (
    <>
      <PageBanner
        title={<>About <span style={{ color:R }}>TrustOn</span></>}
        sub="Who We Are"
        img="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&h=600&fit=crop"
        desc="A trusted leader in Low Voltage and Security System solutions — five years of expertise, certified engineers, and a commitment to excellence on every project."/>

      {/* Who we are */}
      <section className="py-14" style={{ background:"#F7F9FC" }}>
        <div className={W}>
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <FadeUp>
              <Tag>Our Story</Tag>
              <h2 className="text-2xl md:text-3xl font-bold mb-5 leading-tight"
                style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>
                Trusted Leader in <span style={{ color:R }}>Low Voltage</span> &amp; Security Solutions
              </h2>
              <p className="text-sm leading-relaxed mb-4" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>
                TrustOn Company is a trusted leader in Low Voltage and Security System solutions, backed by five years of solid industry expertise. We specialize in designing, installing, and maintaining integrated systems that ensure safety, efficiency, and seamless connectivity for both residential and commercial environments.
              </p>
              <p className="text-sm leading-relaxed mb-4" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>
                With a team of highly skilled and certified professionals, we focus on delivering premium-quality, reliable, and customized solutions tailored to meet each client's unique requirements. Our commitment to excellence, timely delivery, and long-term support has made us a dependable partner for organizations seeking modern security and IT solutions.
              </p>
              <p className="text-sm leading-relaxed" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>
                Our services cover a complete range of low-voltage technologies — from CCTV Surveillance and Fire Alarm Systems to Networking Infrastructure, Audio-Visual Systems, Access Control, Intrusion Detection, and Building Automation.
              </p>
            </FadeUp>
            <FadeUp d={0.15}>
              <div className="relative rounded-2xl overflow-hidden" style={{ height:360 }}>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=800&h=600&fit=crop"
                  alt="TrustOn operations" className="w-full h-full object-cover"/>
                <div className="absolute inset-0" style={{ background:"linear-gradient(135deg,rgba(27,58,74,0.3) 0%,transparent 70%)" }}/>
                <div className="absolute top-5 left-5 flex items-center gap-3 px-4 py-3 rounded-2xl"
                  style={{ background:"rgba(255,255,255,0.97)", boxShadow:"0 6px 24px rgba(27,58,74,0.16)" }}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background:T }}>
                    <Award size={16} style={{ color:R }}/>
                  </div>
                  <div>
                    <div className="text-xs font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>ISO 9001:2015</div>
                    <div className="text-[10px]" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>Quality Certified</div>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 border-t" style={{ background:LG, borderColor:"#E4E9F2" }}>
        <div className={W}>
          <FadeUp>
            <div className="rounded-2xl p-7 md:p-10 flex flex-col md:flex-row gap-6 items-start" style={{ background:T }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background:R }}>
                <Zap size={22} color="white"/>
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Our Mission</h3>
                <p className="text-sm leading-relaxed" style={{ color:"rgba(255,255,255,0.72)", fontFamily:"'Inter',sans-serif" }}>
                  At TrustOn Company, our mission is simple: to provide smart, secure, and innovative solutions that bring peace of mind and improve operational efficiency. We are committed to being a long-term partner — not just a vendor — for every organization we serve.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-t" style={{ background:"#F7F9FC", borderColor:"#E4E9F2" }}>
        <div className={W}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { n:"520+", label:"Projects Completed", Icon:FolderOpen },
              { n:"5+",   label:"Years of Expertise",  Icon:Award },
              { n:"60+",  label:"Certified Engineers", Icon:HardHat },
              { n:"98%",  label:"Client Satisfaction", Icon:Star },
            ].map(({ n, label, Icon }) => (
              <FadeUp key={label}>
                <div className="text-center p-6 rounded-2xl"
                  style={{ background:"white", border:"1px solid #E4E9F2", boxShadow:"0 2px 12px rgba(27,58,74,0.05)" }}>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background:`${R}14` }}>
                    <Icon size={20} style={{ color:R }}/>
                  </div>
                  <div className="text-2xl font-black mb-1" style={{ color:R, fontFamily:"'Space Grotesk',sans-serif" }}>{n}</div>
                  <div className="text-xs" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>{label}</div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-14 border-t" style={{ background:"#F7F9FC", borderColor:"#E4E9F2" }}>
        <div className={W}>
          <FadeUp className="mb-10">
            <Tag>Our Values</Tag>
            <h2 className="text-2xl md:text-3xl font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>
              Why Clients <span style={{ color:R }}>Trust Us</span>
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ Icon, t, d }, i) => (
              <FadeUp key={t} d={i * 0.07}>
                <div className="p-6 rounded-2xl h-full"
                  style={{ background:"white", border:"1px solid #E4E9F2", boxShadow:"0 2px 12px rgba(27,58,74,0.05)" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background:`${R}14` }}>
                    <Icon size={18} style={{ color:R }}/>
                  </div>
                  <h3 className="text-sm font-bold mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>{t}</h3>
                  <p className="text-[11px] leading-relaxed" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>{d}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <CTABlock/>
    </>
  );
}
