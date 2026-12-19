import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import codolioLogo from '../../assets/codolio-logo.png';
import './Footer.css';

const ext = { target: '_blank', rel: 'noopener noreferrer' };

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {year} Yashwanth Thota</p>

        <div className="footer__socials">
          <a href="https://github.com/yashwanth-thota-07" aria-label="GitHub" {...ext}><FaGithub size={18} /></a>
          <a href="https://linkedin.com/in/yashwanth-thota-aba68a388" aria-label="LinkedIn" {...ext}><FaLinkedin size={18} /></a>
          <a href="https://instagram.com/yashellno" aria-label="Instagram" {...ext}><FaInstagram size={18} /></a>
          <a href="https://codolio.com/profile/yashtheog" aria-label="Codolio" {...ext}>
            <img src={codolioLogo} alt="" width="18" height="18" />
          </a>
        </div>

        <p>Built with React · Vite · Framer Motion</p>
      </div>
    </footer>
  );
}
