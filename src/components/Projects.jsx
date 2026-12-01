import SectionHeading from "./SectionHeading";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <SectionHeading eyebrow="projects" lead="From security tooling to hackathon apps and relational database systems.">
          Things I’ve <span className="grad">built</span>
        </SectionHeading>
        <div className="pg">
          {projects.map((p, i) => (
            <div className="card pc rv" key={p.t}>
              <span className="num">0{i + 1}</span>
              <h3>{p.t}</h3>
              <p>{p.p}</p>
              <ul>{p.h.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="tags">{p.k.map((x) => <span className="tag" key={x}>{x}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
