import { FiArrowUpRight } from 'react-icons/fi';
import { useCounter } from '../../hooks/useAnimations';
import Reveal, { SectionHead } from '../Reveal/Reveal';
import mernImg from '../../assets/MERN.png';
import nodejsImg from '../../assets/Nodejs.png';
import problemSolvingImg from '../../assets/Problem Solving.png';
import './CodingProfiles.css';

const profiles = [
  { name: 'All platforms', value: 200, suffix: '+', label: 'Problems solved', color: '#6750e6', link: null },
  { name: 'LeetCode', value: 100, suffix: '+', label: 'Problems solved', color: '#E89A12', link: 'https://leetcode.com/u/sMeZuEGhO5/' },
  { name: 'Codeforces', value: 980, suffix: '', label: 'Contest rating', color: '#1F6FEB', link: 'https://codeforces.com/profile/yashtheog' },
  { name: 'HackerRank', value: 6, suffix: '★', label: 'Problem solving', color: '#1f9d55', link: 'https://hackerrank.com/profile/edukondalu1522' },
];

const certificates = [
  { title: 'MERN Full Stack', image: mernImg },
  { title: 'Node.js', image: nodejsImg },
  { title: 'Problem Solving (HackerRank)', image: problemSolvingImg },
];

function ProfileCard({ p }) {
  const [ref, count] = useCounter(p.value, 1600);
  const Tag = p.link ? 'a' : 'div';
  const linkProps = p.link
    ? { href: p.link, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${p.name} profile` }
    : {};

  return (
    <Tag ref={ref} className="card profile" {...linkProps}>
      <div className="profile__head">
        <span className="profile__name">{p.name}</span>
        {p.link ? (
          <FiArrowUpRight size={16} className="profile__arrow" aria-hidden="true" />
        ) : (
          <span className="profile__dot" style={{ background: p.color }} aria-hidden="true" />
        )}
      </div>
      <div className="profile__stat">
        {count}
        {p.suffix}
      </div>
      <div className="profile__label">{p.label}</div>
      <div className="profile__bar" style={{ background: p.color }} aria-hidden="true" />
    </Tag>
  );
}

export default function CodingProfiles() {
  return (
    <section id="profiles" className="section">
      <div className="container">
        <SectionHead index="04" label="Coding profiles" title="Problem solving, by the numbers." spaced />

        <div className="profiles__grid">
          {profiles.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <ProfileCard p={p} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="certs">
          <span className="certs__title">Certificates:</span>
          {certificates.map((c) => (
            <a key={c.title} href={c.image} target="_blank" rel="noopener noreferrer" className="certs__chip">
              {c.title}
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
