import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import SectionHeading from "./SectionHeading";
import certImg from "../assets/cert.JPG";

const tags = ["SIEM", "Log Analysis", "Threat Detection", "Incident Response", "Packet Analysis", "IDS", "Linux", "SQL", "Bash", "Python"];

export default function Certifications() {
  const [open, setOpen] = useState(false);

  // Close with the Escape key and lock page scroll while the certificate is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <section id="cert">
      <div className="wrap">
        <SectionHeading eyebrow="certification">Credentials</SectionHeading>
        <div className="card cg rv">
          <button type="button" className="zoom" onClick={() => setOpen(true)} aria-label="Enlarge certificate">
            <img src={certImg} alt="Google Cybersecurity Certificate from Coursera" />
            <em>Click to enlarge</em>
          </button>
          <div>
            <h3>Google Cybersecurity Certificate</h3>
            <p className="mono" style={{ fontSize: 13 }}>Google via Coursera · Completed Aug 2025</p>
            <p>Hands-on training in threat detection, incident response, and secure systems across nine courses.</p>
            <div style={{ margin: "16px 0" }}>
              {tags.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
            <p className="mono" style={{ fontSize: 13 }}>
              Tools: Splunk · Chronicle · Wireshark<br />
              Frameworks: NIST · SOC 2 · ISO 27001 · OWASP
            </p>
            <a className="btn" href="https://coursera.org/verify/professional-cert/WOV8G4S1QQV0" target="_blank" rel="noopener noreferrer">
              Verify certificate ↗
            </a>
          </div>
        </div>
      </div>

      {open &&
        createPortal(
          <div className="lb" role="dialog" aria-modal="true" aria-label="Certificate" onClick={() => setOpen(false)}>
            <button type="button" aria-label="Close" onClick={() => setOpen(false)}>✕</button>
            <img src={certImg} alt="Google Cybersecurity Certificate, full size" />
          </div>,
          document.body
        )}
    </section>
  );
}

// import SectionHeading from "./SectionHeading";
// import certImg from "../assets/cert.JPG";

// const tags = ["SIEM", "Log Analysis", "Threat Detection", "Incident Response", "Packet Analysis", "IDS", "Linux", "SQL", "Bash", "Python"];

// export default function Certifications() {
//   return (
//     <section id="cert">
//       <div className="wrap">
//         <SectionHeading eyebrow="certification">Credentials</SectionHeading>
//         <div className="card cg rv">
//           <img src={certImg} alt="Google Cybersecurity Certificate from Coursera" />
//           <div>
//             <h3>Google Cybersecurity Certificate</h3>
//             <p className="mono" style={{ fontSize: 13 }}>Google via Coursera · Completed Aug 2025</p>
//             <p>Hands-on training in threat detection, incident response, and secure systems across nine courses.</p>
//             <div style={{ margin: "16px 0" }}>
//               {tags.map((t) => <span className="tag" key={t}>{t}</span>)}
//             </div>
//             <p className="mono" style={{ fontSize: 13 }}>
//               Tools: Splunk · Chronicle · Wireshark<br />
//               Frameworks: NIST · SOC 2 · ISO 27001 · OWASP
//             </p>
//             <a className="btn" href="https://coursera.org/verify/professional-cert/WOV8G4S1QQV0" target="_blank" rel="noopener noreferrer">
//               Verify certificate ↗
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
