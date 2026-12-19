import { motion, useReducedMotion } from 'framer-motion';

/**
 * Fades + lifts its children into view once, when scrolled to.
 * Respects the user's "reduce motion" setting.
 */
export default function Reveal({ children, delay = 0, y = 24, as = 'div', className, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] ?? motion.div;

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function SectionHead({ index, label, title, spaced = false }) {
  return (
    <Reveal className={`section-head${spaced ? ' section-head--spaced' : ''}`}>
      <p className="section-label">{index} — {label}</p>
      <h2 className="section-title">{title}</h2>
    </Reveal>
  );
}
