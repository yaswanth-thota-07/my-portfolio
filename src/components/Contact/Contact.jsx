import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { FiSend, FiCheck, FiDownload } from 'react-icons/fi';
import Reveal from '../Reveal/Reveal';
import './Contact.css';

const contactRows = [
  { label: 'Email', value: 'thotayashwanth86@gmail.com', href: 'mailto:thotayashwanth86@gmail.com' },
  { label: 'LinkedIn', value: 'yashwanth-thota', href: 'https://linkedin.com/in/yashwanth-thota-aba68a388' },
  { label: 'GitHub', value: 'yashwanth-thota-07', href: 'https://github.com/yashwanth-thota-07' },
  { label: 'Location', value: 'Pune, Maharashtra', href: 'https://maps.app.goo.gl/mfRoTZjgyesXU5Z38' },
];

const empty = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const formRef = useRef(null);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setStatus('sent');
      setForm(empty);
      setTimeout(() => setStatus('idle'), 4000);
    } catch (error) {
      console.error('Failed to send email:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="card contact__card">
          <div className="contact__info">
            <p className="section-label">06 — Contact</p>
            <h2 className="section-title">Have a project or role in mind?</h2>

            <ul className="contact__rows">
              {contactRows.map((r) => (
                <li key={r.label}>
                  <a
                    href={r.href}
                    className="contact__row"
                    {...(r.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="contact__row-label">{r.label}</span>
                    <span className="contact__row-value">{r.value}</span>
                  </a>
                </li>
              ))}
            </ul>

            <a href="/resume.pdf" download className="btn btn--light contact__resume">
              <FiDownload size={16} aria-hidden="true" /> Download resume
            </a>
          </div>

          <form ref={formRef} className="contact__form" onSubmit={onSubmit}>
            <div className="contact__pair">
              <label className="contact__field">
                Name
                <input name="name" type="text" placeholder="Your name" value={form.name} onChange={onChange} required autoComplete="name" />
              </label>
              <label className="contact__field">
                Email
                <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={onChange} required autoComplete="email" />
              </label>
            </div>
            <label className="contact__field">
              Subject
              <input name="subject" type="text" placeholder="What’s it about?" value={form.subject} onChange={onChange} required />
            </label>
            <label className="contact__field">
              Message
              <textarea name="message" rows="5" placeholder="Tell me a little about it…" value={form.message} onChange={onChange} required />
            </label>

            <div className="contact__submit-row">
              <button type="submit" className="btn btn--dark" disabled={status === 'sending'}>
                {status === 'sending' && 'Sending…'}
                {status === 'sent' && (<><FiCheck size={16} aria-hidden="true" /> Sent</>)}
                {(status === 'idle' || status === 'error') && (<>Send message <FiSend size={15} aria-hidden="true" /></>)}
              </button>
              <p className="contact__status" role="status" aria-live="polite">
                {status === 'sent' && 'Thanks! I’ll get back to you soon.'}
                {status === 'error' && 'Couldn’t send right now — please email me directly.'}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
