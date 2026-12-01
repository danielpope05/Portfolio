
const focus = [
  { icon: "🛡️", title: "GRC & IAM", text: "Access reviews, audit evidence, and compliance gaps at TD." },
  { icon: "⚙️", title: "Secure backends", text: "FastAPI risk engine, REST APIs, SQL data models." },
  { icon: "⚡", title: "Automation", text: "Power Platform workflows and Python tooling." },
];

function Terminal() {
  return (
    <div className="term rv">
      <div className="tb"><i /><i /><i /></div>
      <div className="b">
        <span className="c"># ayobami@toronto</span><br />
        <span className="k">$</span> whoami<br /><span className="s">ayobami.popoola</span><br />
        <span className="k">$</span> cat focus.txt<br /><span className="s">secure backend · GRC · risk analysis</span><br />
        <span className="k">$</span> cat stack.txt<br /><span className="s">python fastapi react sql linux</span><br />
        <span className="k">$</span> cat status.txt<br /><span className="s">TD cybersecurity intern → Jan 2027</span><br />
        <span className="k">$</span> <span style={{ animation: "blink 1s steps(1) infinite" }}>▌</span>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about">
      <div className="wrap ag">
        <div className="rv">
          <div className="eyebrow">// about</div>
          <h2>Where software meets <span className="grad">security</span>.</h2>
          <p>
            I’m a fourth-year <strong>Bachelor of Computing (Honours)</strong> student at Queen’s University, specializing in cybersecurity. I enjoy building at the intersection of software development and security, with experience in Python, FastAPI, React, SQL, and Linux-based systems.
          </p>
          <p>
            I’m especially drawn to <strong>secure backend systems</strong>, risk analysis, and solving real-world technical problems through hands-on projects and continuous learning.
          </p>
          <div className="fc">
            {focus.map((f) => (
              <div key={f.title}>{f.icon}<b>{f.title}</b>{f.text}</div>
            ))}
          </div>
        </div>
        <Terminal />
      </div>
    </section>
  );
}
