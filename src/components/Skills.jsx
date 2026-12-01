import SectionHeading from "./SectionHeading";
import { skills, core } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" style={{ background: "var(--bg2)" }}>
      <div className="wrap">
        <SectionHeading
          eyebrow="toolkit"
          lead="A growing toolkit across software development, cybersecurity, systems, and modern web technologies. Highlighted tools are my core stack."
        >
          Skills & tools
        </SectionHeading>
        <div className="stk">
          {Object.entries(skills).map(([group, items]) => (
            <div className="sr" key={group}>
              <span className="sl">{group}</span>
              <div>
                {items.map((s) => (
                  <span key={s} className={`sk${core.includes(s) ? " hl" : ""}`}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
