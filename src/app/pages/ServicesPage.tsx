import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { R, T, TXT, BODY, W, FadeUp, Tag, PageBanner, CTABlock, QuoteModal } from "../shared";

const SVCS = [
  { t:"Presales Support",
    d:"Expert guidance from day one — we assess your needs, recommend the right technologies, and build a clear roadmap before any investment is made.",
    img:"https://images.unsplash.com/photo-1557804506-669a67965ba0?w=900&h=600&fit=crop&auto=format",
    col:R,
    points:["Site needs assessment","Technology recommendation","Budget planning","Project roadmap"] },
  { t:"Designing / Consultation",
    d:"Detailed engineering drawings, system architecture, and compliance-ready design documentation tailored to your site and operational requirements.",
    img:"https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&h=600&fit=crop&auto=format",
    col:T,
    points:["Engineering drawings","System architecture","Compliance documentation","Bill of materials"] },
  { t:"Installation Service",
    d:"Professional end-to-end installation by certified engineers ensuring every component is deployed, tested, and commissioned to specification.",
    img:"https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=900&h=600&fit=crop&auto=format",
    col:"#f97316",
    points:["Certified engineers","On-site project management","Testing & commissioning","Handover documentation"] },
  { t:"Troubleshooting",
    d:"Rapid diagnosis and resolution of faults across all installed systems — minimising downtime and restoring full functionality as quickly as possible.",
    img:"https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=900&h=600&fit=crop&auto=format",
    col:"#8b5cf6",
    points:["Fault diagnosis","Remote & on-site support","Root cause analysis","Preventive recommendations"] },
  { t:"On Call Solution",
    d:"Round-the-clock on-call support from our certified engineers — available whenever you need urgent technical assistance or emergency response.",
    img:"https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=900&h=600&fit=crop&auto=format",
    col:"#0ea5e9",
    points:["24/7 availability","Emergency response","Remote diagnostics","Priority escalation"] },
  { t:"Maintenance / AMC / CMC",
    d:"Comprehensive Annual and Comprehensive Maintenance Contracts that keep your systems performing at peak efficiency with scheduled visits and priority support.",
    img:"https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=900&h=600&fit=crop&auto=format",
    col:"#10b981",
    points:["Scheduled preventive visits","Priority response SLA","Parts & labour coverage","Performance reporting"] },
];

function useInView(ref: React.RefObject<Element | null>, opts?: { once?: boolean; margin?: string }) {
  const [v, setV] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setV(true); if (opts?.once) obs.disconnect(); }
    }, { rootMargin: opts?.margin });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return v;
}

export function ServicesPage() {
  const r = useRef(null);
  const v = useInView(r, { once:true, margin:"-50px" });
  const [quoteService, setQuoteService] = useState<{ title:string; col:string } | null>(null);
  return (
    <>
      <PageBanner
        title={<>Our <span style={{ color:R }}>Services</span></>}
        sub="What We Offer"
        img="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1400&h=600&fit=crop"
        desc="From presales consultation to full installation and long-term maintenance — TrustOn delivers end-to-end Low Voltage and Security System solutions tailored to your needs."/>

      <section className="py-14" style={{ background:"#F7F9FC" }}>
        <div className={W}>
          <FadeUp className="mb-12">
            <Tag>Our Services</Tag>
            <h2 className="text-2xl md:text-3xl font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>
              Complete <span style={{ color:R }}>ELV Solutions</span>
            </h2>
            <p className="text-sm mt-3 max-w-lg" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>
              From initial consultation to long-term maintenance, TrustOn delivers end-to-end Low Voltage and Security System solutions.
            </p>
          </FadeUp>

          <div ref={r} className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {SVCS.map(({ t, d, img, col, points }, i) => (
              <motion.div key={t}
                initial={{ opacity:0, y:24 }} animate={v?{opacity:1,y:0}:{}}
                transition={{ duration:0.55, ease:[0.22,1,0.36,1], delay:i*0.12 }}
                className="group rounded-2xl overflow-hidden flex flex-col"
                style={{ background:"white", border:"1px solid #E4E9F2", boxShadow:"0 4px 20px rgba(27,58,74,0.07)" }}>
                {/* image */}
                <div className="relative overflow-hidden flex-shrink-0" style={{ height:200 }}>
                  <ImageWithFallback src={img} alt={t}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                  <div className="absolute top-0 left-0 right-0 h-[4px]" style={{ background:col }}/>
                  <div className="absolute inset-0" style={{ background:"linear-gradient(180deg,transparent 50%,rgba(7,16,26,0.6) 100%)" }}/>
                  <div className="absolute bottom-4 left-4">
                    <h3 className="font-bold text-white text-base" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{t}</h3>
                  </div>
                </div>
                {/* content */}
                <div className="flex flex-col p-5 flex-1">
                  <p className="text-[11px] leading-relaxed mb-4 flex-1"
                    style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>{d}</p>
                  <ul className="space-y-1.5 mb-5">
                    {points.map(pt => (
                      <li key={pt} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background:col }}/>
                        <span className="text-[11px]" style={{ color:TXT, fontFamily:"'Inter',sans-serif" }}>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => setQuoteService({ title:t, col })}
                    className="flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl self-start"
                    style={{ background:col, color:"white", fontFamily:"'Space Grotesk',sans-serif" }}>
                    Get a Quote <ChevronRight size={12}/>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABlock/>

      <AnimatePresence>
        {quoteService && (
          <QuoteModal title={quoteService.title} col={quoteService.col} onClose={() => setQuoteService(null)}/>
        )}
      </AnimatePresence>
    </>
  );
}
