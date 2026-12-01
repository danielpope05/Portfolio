import SectionHeading from "./SectionHeading";
import { work } from "../data/work";

export default function WorkExperience() {
  return (
    <section id="experience" style={{ background: "var(--bg2)" }}>
      <div className="wrap">
        <SectionHeading eyebrow="experience" lead="Cybersecurity, leadership, communication, safety, and program coordination.">
          Work experience
        </SectionHeading>
        <div className="tl">
          {work.map((w) => (
            <div className={`ti rv${w.now ? " now" : ""}`} key={w.t + w.d}>
              <div className="card">
                <div className="th"><h3>{w.t}</h3><span className="date">{w.d}</span></div>
                <p className="org" style={{ margin: 0 }}>{w.o}</p>
                {w.h.length > 0 && (
                  <ul style={{ marginTop: 14 }}>
                    {w.h.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
