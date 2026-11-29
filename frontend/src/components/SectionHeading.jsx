export default function SectionHeading({ number, label, title, description }) {
  return <header className="section-title" data-reveal="up"><div className="section-index"><span>{number}</span>{label}</div><div><h2>{title}</h2>{description && <p>{description}</p>}</div></header>;
}
