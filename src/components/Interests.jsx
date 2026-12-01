import SectionHeading from "./SectionHeading";
import { interests } from "../data/interests";

export default function Interests() {
  return (
    <section id="interests">
      <div className="wrap">
        <SectionHeading eyebrow="beyond code" lead="Beyond technology, I enjoy activities that challenge creativity, discipline, and exploration.">
          Interests
        </SectionHeading>
        <div className="ig">
          {interests.map(([icon, title, text]) => (
            <div className="card rv" key={title}>
              <span className="e">{icon}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
