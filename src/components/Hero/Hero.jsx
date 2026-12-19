import { motion, useReducedMotion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight } from 'react-icons/fi';
import { useTypingEffect } from '../../hooks/useAnimations';
import profileImage from '../../assets/profile-night.jpg';
import './Hero.css';

const roles = ['Full Stack Developer', 'Problem Solver', 'MERN Stack Enthusiast', 'Lifelong Learner'];

const socials = [
  { href: 'https://github.com/yashwanth-thota-07', label: 'GitHub', icon: FiGithub },
  { href: 'https://linkedin.com/in/yashwanth-thota-aba68a388', label: 'LinkedIn', icon: FiLinkedin },
  { href: 'mailto:thotayashwanth86@gmail.com', label: 'Email', icon: FiMail },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const typed = useTypingEffect(roles, 70, 35, 1800);

  const rise = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 28, filter: 'blur(10px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] },
  });

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <motion.h1 className="hero__name" {...rise(0.1)}>
            Yashwanth
            <span>Thota</span>
          </motion.h1>

          <motion.p className="hero__role" {...rise(0.22)}>
            <span aria-hidden="true">&gt; </span>
            <span className="sr-only">Full Stack Developer</span>
            <span aria-hidden="true">{reduce ? roles[0] : typed}</span>
            <span className="hero__cursor" aria-hidden="true" />
          </motion.p>

          <motion.p className="hero__desc" {...rise(0.32)}>
            Second-year B.Tech IT student at Army Institute of Technology, Pune. I build
            backend-heavy web apps with the MERN stack and sharpen my problem solving
            through DSA and Codeforces contests.
          </motion.p>

          <motion.div className="hero__actions" {...rise(0.42)}>
            <a href="#projects" className="btn btn--dark">
              View projects <FiArrowRight className="btn__arrow" size={16} aria-hidden="true" />
            </a>
            <a href="/resume.pdf" download className="btn btn--light">
              <FiDownload size={16} aria-hidden="true" /> Resume
            </a>
          </motion.div>

          <motion.div className="hero__socials" {...rise(0.5)}>
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="hero__social"
                aria-label={label}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="hero__photo"
          initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="hero__glow" aria-hidden="true" />
          <div className="hero__frame">
            <div className="hero__frame-inner">
              <img src={profileImage} alt="Yashwanth Thota" className="hero__img" width="870" height="1087" />
              <div className="hero__shade" aria-hidden="true" />
            </div>
          </div>
          <div className="hero__tag">
            <span className="hero__tag-dot" aria-hidden="true" />
            AIT Pune · B.Tech IT
          </div>
        </motion.div>
      </div>
    </section>
  );
}
