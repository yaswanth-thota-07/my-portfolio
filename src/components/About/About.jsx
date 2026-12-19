import { useCounter } from '../../hooks/useAnimations';
import Reveal, { SectionHead } from '../Reveal/Reveal';
import './About.css';

const stats = [
  { label: 'Projects built', value: 10, suffix: '+' },
  { label: 'Problems solved', value: 200, suffix: '+' },
  { label: 'Technologies', value: 12, suffix: '+' },
  { label: 'Certifications', value: 3, suffix: '' },
];

const tags = ['MERN Stack', 'REST APIs', 'React', 'DSA', 'Competitive Programming'];

function Stat({ stat, index }) {
  const [ref, count] = useCounter(stat.value, 1600);
  return (
    <Reveal delay={index * 0.08}>
      <div ref={ref} className="card about__stat">
        <div className="about__stat-value">
          {count}
          {stat.suffix}
        </div>
        <div className="about__stat-label">{stat.label}</div>
      </div>
    </Reveal>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about__grid">
          <SectionHead index="01" label="About" title="Learning by building real things." />

          <Reveal delay={0.1} className="about__text">
            <p>
              I’m a second-year B.Tech Information Technology student at{' '}
              <strong>Army Institute of Technology, Pune</strong>. What started as curiosity about
              programming became a habit of building projects that solve real problems.
            </p>
            <p>
              My focus is full-stack development with the <strong>MERN stack</strong> — authentication
              systems, payment gateway backends, REST APIs and responsive React apps. Alongside that I
              practise DSA and compete regularly on Codeforces.
            </p>
            <ul className="about__tags" aria-label="Focus areas">
              {tags.map((t) => (
                <li key={t} className="pill">{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="about__stats">
          {stats.map((s, i) => (
            <Stat key={s.label} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
