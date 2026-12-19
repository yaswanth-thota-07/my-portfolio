import Reveal, { SectionHead } from '../Reveal/Reveal';
import './Skills.css';

const groups = [
  {
    label: 'Frontend',
    items: [
      { name: 'HTML', color: '#E34F26' },
      { name: 'CSS', color: '#1572B6' },
      { name: 'JavaScript', color: '#E5C700' },
      { name: 'React', color: '#3FB6D9' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Node.js', color: '#339933' },
      { name: 'Express.js', color: '#15131d' },
      { name: 'REST APIs', color: '#6750e6' },
      { name: 'JWT Auth', color: '#d14d8b' },
    ],
  },
  {
    label: 'Database',
    items: [{ name: 'MongoDB', color: '#47A248' }],
  },
  {
    label: 'Programming & DSA',
    items: [
      { name: 'C++', color: '#00599C' },
      { name: 'Data Structures', color: '#6750e6' },
      { name: 'Algorithms', color: '#6750e6' },
    ],
  },
  {
    label: 'Tools',
    items: [
      { name: 'Git', color: '#F05032' },
      { name: 'GitHub', color: '#15131d' },
      { name: 'Postman', color: '#FF6C37' },
      { name: 'Render', color: '#2bb5a0' },
      { name: 'Vercel', color: '#15131d' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHead index="02" label="Skills" title="The stack I work in." spaced />

        <div className="skills__grid">
          {groups.map((g, i) => (
            <Reveal key={g.label} delay={i * 0.06} className="card skills__group">
              <div className="skills__head">
                <h3>{g.label}</h3>
                <span>{String(g.items.length).padStart(2, '0')}</span>
              </div>
              <ul className="skills__list">
                {g.items.map((s) => (
                  <li key={s.name} className="skills__chip">
                    <span className="skills__dot" style={{ background: s.color }} aria-hidden="true" />
                    {s.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
