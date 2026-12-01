import SectionHeading from "./SectionHeading";
import { leadership } from "../data/leadership";

export default function LeadershipExperience() {
  return (
    <section id="leadership" style={{ background: "var(--bg2)" }}>
      <div className="wrap">
        <SectionHeading
          eyebrow="leadership"
          lead="Mentorship, community engagement, and student leadership through university organizations and community initiatives."
        >
          Leadership & volunteering
        </SectionHeading>
        <div className="lg">
          {leadership.map((l) => (
            <details className="lr rv" key={l.t + l.d}>
              <summary>
                <div><h3>{l.t}</h3><small>{l.o}</small></div>
                <span className="date">{l.d}</span>
                <b>+</b>
              </summary>
              <ul>{l.h.map((x) => <li key={x}>{x}</li>)}</ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
