import { sections } from "../data/sections";

export default function SideRail({ active }) {
  return (
    <aside className="rail" aria-label="Section navigation">
      {sections.map((s) => (
        <a key={s.id} href={`#${s.id}`} data-l={s.label} className={active === s.id ? "on" : ""} />
      ))}
    </aside>
  );
}
