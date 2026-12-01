import Reveal from './Reveal';

export default function SectionTitle({ index, kicker, title, subtitle }) {
  return (
    <Reveal className="section-title">
      <p className="kicker"><span className="mono">{index}</span> {kicker}</p>
      <h2>{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}
