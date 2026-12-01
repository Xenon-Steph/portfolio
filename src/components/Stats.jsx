import { useEffect, useState } from 'react';
import { stats } from '../data/profile';
import { useInView } from '../hooks/useInView';

function Counter({ value, suffix, start }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(value); return; }
    const duration = 1200;
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);
  return <>{n}{suffix}</>;
}

export default function Stats() {
  const [ref, inView] = useInView({ threshold: 0.4 });
  return (
    <div className="container">
      <ul className="stats" ref={ref}>
        {stats.map((s) => (
          <li key={s.label}>
            <strong className="stat-value"><Counter value={s.value} suffix={s.suffix} start={inView} /></strong>
            <span className="stat-label">{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
