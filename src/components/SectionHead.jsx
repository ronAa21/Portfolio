export default function SectionHead({ id, label, title, lead }) {
  return (
    <header className="section-head">
      <p className="kicker">{label}</p>
      <h2 className="h2" id={id}>
        {title}
      </h2>
      {lead ? <p className="lead">{lead}</p> : null}
    </header>
  );
}
