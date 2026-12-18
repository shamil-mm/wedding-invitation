import { motion, useReducedMotion } from 'framer-motion';

/** Fades its children in the first time they scroll into view. */
export default function Reveal({ as = 'div', delay = 0, className, children, ...rest }) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1], delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
