/** A purely decorative illustration. Hidden from assistive technology. */
export default function Art({ src, className = '', eager = false }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`art ${className}`}
    />
  );
}
