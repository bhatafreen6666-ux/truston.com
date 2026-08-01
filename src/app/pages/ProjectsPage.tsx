import { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { R, T, LG, TXT, BODY, W, FadeUp, Tag, PageBanner, CTABlock } from "../shared";

const PROJS = [
  {
    n: "AIIMS Jammu",
    loc: "Jammu",
    c: "Healthcare",
    systems: ["Fire Alarm System","PA System","CCTV Surveillance","Access Control"],
    i: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "ESIC Hospital",
    loc: "Ompora, Budgam",
    c: "Healthcare",
    systems: ["Network Infrastructure","PA System","Emergency Lighting","CCTV","EPABX","Conference Room"],
    i: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "Four Points Sheraton",
    loc: "Sonwar by Marriott",
    c: "Hospitality",
    systems: ["Fire Alarm","PA System","Network Infra","Access Control","Panic Alarm","CCTV","BGM"],
    i: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "Physics Wallah",
    loc: "Parraypora, Srinagar",
    c: "Education",
    systems: ["CCTV Surveillance","Smart Classrooms","Wired/Wireless Network"],
    i: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "Kendriya Vidyalaya",
    loc: "Trespone Valley, Kargil",
    c: "Education",
    systems: ["Network Infrastructure"],
    i: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "NIT Srinagar",
    loc: "Srinagar",
    c: "Education",
    systems: ["Wired/Wireless Network","Fire Alarm","EPABX"],
    i: "https://images.unsplash.com/photo-1621831337128-35676ca30868?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "ABCI Infra",
    loc: "Kashmir",
    c: "Commercial",
    systems: ["CCTV Surveillance","Biometric Access","Network Infrastructure"],
    i: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "Royal Spring Golf Course",
    loc: "Srinagar",
    c: "Commercial",
    systems: ["Power Fencing"],
    i: "https://images.unsplash.com/photo-1600531529272-023c4b821f14?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "District Jail",
    loc: "Anantnag",
    c: "Government",
    systems: ["Power Fencing"],
    i: "https://images.unsplash.com/photo-1570498839593-e565b39455fc?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "Pine & Peaks",
    loc: "Gulmarg",
    c: "Hospitality",
    systems: ["Fire Alarm System","PA System"],
    i: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "Six Seasons",
    loc: "Pahalgam",
    c: "Hospitality",
    systems: ["Wired/Wireless Network","Fire Alarm","CCTV Surveillance","EPABX"],
    i: "https://images.unsplash.com/photo-1455587734955-081b22074882?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "Sarband Resorts",
    loc: "Harwan",
    c: "Hospitality",
    systems: ["Wired/Wireless Network","Fire Alarm","CCTV","EPABX","Access Control"],
    i: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "FBS U-19 OFC",
    loc: "Kashmir",
    c: "Commercial",
    systems: ["Underground Optical Fiber Network","Fiber Design & Execution"],
    i: "https://images.unsplash.com/photo-1602526432604-029a709e131b?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "Border Roads Organisation",
    loc: "BRO, J&K",
    c: "Government",
    systems: ["CCTV Surveillance"],
    i: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "Four Points By Sheraton",
    loc: "Sonamarg",
    c: "Hospitality",
    systems: ["Data-IT & Networking","Audio Video & BGM","Fire Alarm (HoneyWell)","CCTV (Samsung-Hanwa)","Access & Panic Alarm (Rosslare)"],
    i: "https://images.unsplash.com/photo-1543489822-c49534f3271f?w=700&h=500&fit=crop&auto=format",
  },
  {
    n: "Six Seasons",
    loc: "Nowgam",
    c: "Hospitality",
    systems: ["Wired/Wireless Network","Fire Alarm","CCTV Surveillance","EPABX"],
    i: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=700&h=500&fit=crop&auto=format",
  },
];

const CATS = ["All","Healthcare","Hospitality","Education","Commercial","Government"];

const CAT_COL: Record<string, string> = {
  Healthcare:  "#ef4444",
  Hospitality: "#8b5cf6",
  Education:   "#0ea5e9",
  Commercial:  "#f97316",
  Government:  "#10b981",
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

const PER_PAGE = 4;

export function ProjectsPage() {
  const [cat, setCat] = useState("All");
  const [page, setPage] = useState(1);
  const r = useRef(null);
  const v = useInView(r);

  const filtered = cat === "All" ? PROJS : PROJS.filter(p => p.c === cat);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const changeCat = (c: string) => { setCat(c); setPage(1); };
  const changePage = (p: number) => { setPage(p); window.scrollTo({ top: 0, behavior:"smooth" }); };

  return (
    <>
      <PageBanner
        title={<>Landmark <span style={{ color:R }}>Projects</span></>}
        sub="Our Projects"
        img="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&h=600&fit=crop&auto=format"
        desc="16 landmark installations across healthcare, hospitality, education, and government sectors — each a testament to TrustOn's engineering excellence."/>

      <section className="py-14" style={{ background:"#F7F9FC" }}>
        <div className={W}>
          <FadeUp className="mb-10">
            <Tag>Projects</Tag>
            <h2 className="text-2xl md:text-3xl font-bold" style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>
              Our <span style={{ color:R }}>Completed Projects</span>
            </h2>
            <p className="text-sm mt-3 max-w-xl" style={{ color:BODY, fontFamily:"'Inter',sans-serif" }}>
              From hospitals and hotels to schools and government facilities — delivering precision-engineered ELV solutions across Jammu & Kashmir and beyond.
            </p>
          </FadeUp>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {CATS.map(c => (
              <button key={c} onClick={() => changeCat(c)}
                className="px-4 py-2 rounded-xl text-xs font-bold transition-all"
                style={{
                  background: cat === c ? T : "white",
                  color: cat === c ? "white" : BODY,
                  border: `1px solid ${cat === c ? T : "#E4E9F2"}`,
                  fontFamily:"'Space Grotesk',sans-serif",
                }}>
                {c}
                {c !== "All" && (
                  <span className="ml-1.5 opacity-60 text-[10px]">
                    ({PROJS.filter(p => p.c === c).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          <div ref={r} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {paginated.map(({ n, loc, c, systems, i }, idx) => {
              const cc = CAT_COL[c] ?? R;
              return (
                <motion.div key={`${n}-${loc}`}
                  initial={{ opacity:0, y:20 }} animate={v ? { opacity:1, y:0 } : {}}
                  transition={{ duration:0.45, ease:[0.22,1,0.36,1], delay:idx*0.05 }}
                  className="group rounded-2xl overflow-hidden flex flex-col"
                  style={{
                    background:"white", border:"1px solid #E4E9F2",
                    boxShadow:"0 2px 12px rgba(27,58,74,0.06)",
                    transition:"transform 0.22s, box-shadow 0.22s",
                  }}
                  onMouseEnter={e=>{ const el=e.currentTarget as HTMLElement; el.style.transform="translateY(-4px)"; el.style.boxShadow="0 12px 32px rgba(27,58,74,0.12)"; }}
                  onMouseLeave={e=>{ const el=e.currentTarget as HTMLElement; el.style.transform="translateY(0)"; el.style.boxShadow="0 2px 12px rgba(27,58,74,0.06)"; }}>

                  {/* image — fixed height for all cards */}
                  <div className="relative overflow-hidden flex-shrink-0" style={{ height:160 }}>
                    <ImageWithFallback src={i} alt={n}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                    <div className="absolute inset-0"
                      style={{ background:"linear-gradient(180deg,rgba(7,16,26,0.08) 0%,rgba(7,16,26,0.62) 100%)" }}/>
                    <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background:cc }}/>
                    <div className="absolute top-2.5 left-3">
                      <span className="text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full"
                        style={{ background:`${cc}cc`, color:"white", fontFamily:"'Inter',sans-serif", backdropFilter:"blur(6px)" }}>
                        {c}
                      </span>
                    </div>
                  </div>

                  {/* content — flex-1 makes all cards stretch to equal height in same row */}
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-bold text-sm leading-tight mb-0.5"
                      style={{ fontFamily:"'Space Grotesk',sans-serif", color:TXT }}>{n}</h3>
                    <p className="text-[10px] mb-3" style={{ color:"#94A3B8", fontFamily:"'Inter',sans-serif" }}>{loc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {systems.map(s => (
                        <span key={s}
                          className="text-[9px] font-semibold px-2 py-0.5 rounded-full leading-relaxed"
                          style={{ background:`${cc}12`, color:cc, border:`1px solid ${cc}28`, fontFamily:"'Inter',sans-serif" }}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10 flex-wrap">
              {/* Prev */}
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

              {/* Page numbers */}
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

              {/* Next */}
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
            Showing {(page-1)*PER_PAGE+1}–{Math.min(page*PER_PAGE, filtered.length)} of {filtered.length} projects
          </p>
        </div>
      </section>

      <CTABlock/>
    </>
  );
}
