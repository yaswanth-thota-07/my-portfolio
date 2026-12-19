import { FiGithub, FiArrowUpRight } from 'react-icons/fi';
import Reveal, { SectionHead } from '../Reveal/Reveal';
import weather from '../../assets/weather.webp';
import movieFinder from '../../assets/movie-finder.webp';
import auth from '../../assets/auth.webp';
import gym from '../../assets/gym.webp';
import api from '../../assets/api.webp';
import payment from '../../assets/payment.webp';
import './Projects.css';

const featured = [
  {
    title: 'Authentication System',
    description:
      'Complete MERN authentication with JWT, protected routes, password hashing, email verification and session management.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/yashwanth-thota-07/Backend-Authentication',
    live: 'https://github.com/yashwanth-thota-07/Backend-Authentication',
    image: auth,
  },
  {
    title: 'Online Payment System',
    description:
      'Razorpay payment gateway on a Node.js + Express backend: order creation, secure processing, signature verification and callback handling.',
    tags: ['Node.js', 'Express', 'Razorpay', 'MongoDB'],
    github: 'https://github.com/yashwanth-thota-07/payment-gateway-backend',
    live: 'https://payment-gateway-backend-ud1i.onrender.com/',
    image: payment,
  },
];

const others = [
  {
    title: 'Custom REST APIs',
    description: 'CRUD APIs with middleware, validation and error handling.',
    stack: 'Express · MongoDB',
    github: 'https://github.com/yashwanth-thota-07/todo-list-api',
    live: 'https://github.com/yashwanth-thota-07/todo-list-api',
    image: api,
  },
  {
    title: 'IronPulse Gym',
    description: 'Client gym site with plans, trainers and schedules.',
    stack: 'React · CSS',
    github: 'https://github.com/yashwanth-thota-07/IronPulse-Gym',
    live: 'https://iron-pulse-gym-beta.vercel.app/',
    image: gym,
  },
  {
    title: 'Movie Finder',
    description: 'Search movies, ratings and trailers via a movie API.',
    stack: 'React · API',
    github: 'https://github.com/yashwanth-thota-07/Movie-Finder',
    live: 'https://movie-finder-neon-psi.vercel.app/',
    image: movieFinder,
  },
  {
    title: 'Weather App',
    description: 'Vanilla JS mini project with live weather data.',
    stack: 'JavaScript · DOM',
    github: 'https://github.com/yashwanth-thota-07/weather-app',
    live: 'https://yashwanth-thota-07.github.io/weather-app/',
    image: weather,
  },
];

const ext = { target: '_blank', rel: 'noopener noreferrer' };

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects__top">
          <SectionHead index="03" label="Projects" title="Selected work." />
          <a href="https://github.com/yashwanth-thota-07" className="projects__all" {...ext}>
            All repos on GitHub →
          </a>
        </div>

        <div className="projects__featured">
          {featured.map((p, i) => (
            <Reveal key={p.title} as="article" delay={i * 0.1} className="card project">
              <div className="project__shot">
                <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
              </div>
              <div className="project__body">
                <span className="project__badge">Featured</span>
                <h3 className="project__title">{p.title}</h3>
                <p className="project__desc">{p.description}</p>
                <ul className="project__tags" aria-label="Tech used">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="project__actions">
                  <a href={p.github} className="project__btn" {...ext}>
                    <FiGithub size={16} aria-hidden="true" /> Code
                  </a>
                  <a href={p.live} className="project__btn project__btn--primary" {...ext}>
                    Live demo <FiArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="projects__others">
          {others.map((p, i) => (
            <Reveal key={p.title} as="article" delay={i * 0.06} className="card project project--small">
              <div className="project__shot">
                <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
              </div>
              <div className="project__body">
                <h3 className="project__title">{p.title}</h3>
                <p className="project__desc">{p.description}</p>
                <p className="project__stack">{p.stack}</p>
                <div className="project__links">
                  <a href={p.github} {...ext}>Code</a>
                  <a href={p.live} className="project__live" {...ext}>Live ↗</a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
