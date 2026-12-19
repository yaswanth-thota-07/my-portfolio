import Reveal, { SectionHead } from '../Reveal/Reveal';
import './Testimonials.css';

// "My Journey" timeline (kept the original component name so imports don't change)
const journey = [
  {
    type: 'Education',
    period: '2025 — Present',
    role: 'B.Tech, Information Technology',
    org: 'Army Institute of Technology, Pune',
    description: 'Second year. Active in coding competitions, hackathons and full-stack projects.',
  },
  {
    type: 'Leadership',
    period: '2026 — Present',
    role: 'Joint Secretary',
    org: 'College Innovation & Development Club (CIDC), AIT',
    description: 'Driving innovation initiatives and running technical events, workshops and hackathons.',
  },
  {
    type: 'Freelance',
    period: '2025 — Present',
    role: 'Full Stack Web Developer',
    org: 'Independent',
    description: 'Delivered responsive sites for clients, including a restaurant and a gym — from requirements to deployment.',
  },
  {
    type: 'Practice',
    period: '2025 — Present',
    role: 'DSA & Competitive Programming',
    org: 'LeetCode · Codeforces · HackerRank',
    description: '200+ problems solved, Codeforces rating 980, 6★ problem solving on HackerRank.',
  },
];

export default function Testimonials() {
  return (
    <section id="journey" className="section">
      <div className="container journey__grid">
        <SectionHead index="05" label="Journey" title="Education & experience." />

        <ol className="journey__list">
          {journey.map((j, i) => (
            <Reveal key={j.role} as="li" delay={i * 0.08} className="card journey__item">
              <span className="journey__marker" aria-hidden="true" />
              <div className="journey__meta">
                <span className="journey__type">{j.type}</span>
                <span className="journey__period">{j.period}</span>
              </div>
              <h3 className="journey__role">{j.role}</h3>
              <p className="journey__org">{j.org}</p>
              <p className="journey__desc">{j.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
