import { useState } from "react";
import { sections } from "../data/sections";
import useTheme from "../hooks/useTheme";

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const toggleTheme = useTheme();

  return (
    <nav>
      <div className="wrap">
        <a className="logo" href="#home">ayobami<i>.</i>dev</a>
        <div className={`links${open ? " open" : ""}`} onClick={() => setOpen(false)}>
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={active === s.id ? "on" : ""}>
              {s.label}
            </a>
          ))}
        </div>
        <div>
          <button className="ib" aria-label="Toggle theme" onClick={toggleTheme}>◐</button>{" "}
          <button className="ib" id="menu" aria-label="Menu" onClick={() => setOpen((o) => !o)}>☰</button>
        </div>
      </div>
    </nav>
  );
}
