/**
 * Pill-shaped button. Renders an <a> when given `href`, otherwise a <button>.
 * variant: "solid" (maroon fill) or "outline".
 */
export default function PillButton({ variant = 'solid', href, className = '', children, ...rest }) {
  const classes = `pill pill--${variant} ${className}`;

  if (href) {
    return (
      <a className={classes} href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
