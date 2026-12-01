export default function SectionHeading({ eyebrow, children, lead }) {
  return (
    <div className="rv">
      <div className="eyebrow">// {eyebrow}</div>
      <h2>{children}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
