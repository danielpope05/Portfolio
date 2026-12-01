import profileImg from "../assets/p26.jpg";
import useTyped from "../hooks/useTyped";

const roles = [
  "Secure backend developer",
  "Computing student @ Queen’s University",
];

export default function Hero() {
  const role = useTyped(roles);
  return (
    <header id="home">
      <section id="hero">
        <div className="wrap hg">
          <div>
            <div className="pill"><span className="dot" />Cybersecurity Intern @ TD</div>
            <h1><span className="grad">Ayobami<br />Popoola</span></h1>
            <div className="role">{role}</div>
            <div className="btns">
              <a className="btn p" href="#projects">View my work →</a>
              <a className="btn" href="#contact">Get in touch</a>
            </div>
          </div>
          <div className="ph">
            <img src={profileImg} alt="Ayobami Popoola in a blue suit" />
          </div>
        </div>
      </section>
    </header>
  );
}

// import profileImg from "../assets/p26.jpg";
// import useTyped from "../hooks/useTyped";

// const roles = [
//   "Cyber intern",
//   "Secure backend developer",
//   "Computing student @ Queen’s University",
// ];

// export default function Hero() {
//   const role = useTyped(roles);
//   return (
//     <header id="home">
//       <section id="hero">
//         <div className="wrap hg">
//           <div>
//             <div className="pill"><span className="dot" />Cybersecurity Intern @ TD</div>
//             <h1><span className="grad">Ayobami<br />Popoola</span></h1>
//             <div className="role">{role}</div>
//             <p className="sub">
//               I build secure, practical, user-focused software, from risk-scoring backends to the audits that keep a bank’s access tight.
//             </p>
//             <div className="btns">
//               <a className="btn p" href="#projects">View my work →</a>
//               <a className="btn" href="#contact">Get in touch</a>
//             </div>
//           </div>
//           <div className="ph">
//             <img src={profileImg} alt="Ayobami Popoola in a blue suit" />
//             <div className="chip c1"><b>Queen’s University</b><span>Computing (Honours) · 4th year</span></div>
//             <div className="chip c2"><b>🛡️ Google Cybersecurity</b><span>Professional Certificate</span></div>
//           </div>
//         </div>
//       </section>
//     </header>
//   );
// }

// import profileImg from "../assets/p26.jpg";
// import useTyped from "../hooks/useTyped";

// const roles = [
//   "Cybersecurity & GRC intern",
//   "Secure backend developer",
//   "Computing student @ Queen’s",
//   "Risk & compliance enthusiast",
// ];

// export default function Hero() {
//   const role = useTyped(roles);
//   return (
//     <header id="home">
//       <section id="hero">
//         <div className="wrap hg">
//           <div>
//             <div className="pill"><span className="dot" />Cybersecurity Intern @ TD</div>
//             <h1><span className="grad">Ayobami<br />Popoola</span></h1>
//             <div className="role">{role}</div>
//             <p className="sub">
//               I build secure, practical, user-focused software, from risk-scoring backends to the audits that keep a bank’s access tight.
//             </p>
//             <div className="btns">
//               <a className="btn p" href="#projects">View my work →</a>
//               <a className="btn" href="#contact">Get in touch</a>
//             </div>
//           </div>
//           <div className="ph">
//             <img src={profileImg} alt="Ayobami Popoola in a blue suit" />
//             <div className="chip c1"><b>Queen’s University</b><span>Computing (Honours) · 4th year</span></div>
//             <div className="chip c2"><b>🛡️ Google Cybersecurity</b><span>Professional Certificate</span></div>
//           </div>
//         </div>
//       </section>
//     </header>
//   );
// }
