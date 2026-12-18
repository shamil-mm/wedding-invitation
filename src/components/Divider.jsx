const ORNAMENTS = {
  /* short rule – leaf knot – short rule */
  flourish: {
    viewBox: '0 0 120 12',
    paths: (
      <>
        <path d="M2 6H44M76 6H118" />
        <path d="M60 1.5C56 4.5 51 6 46 6C51 6 56 7.5 60 10.5C64 7.5 69 6 74 6C69 6 64 4.5 60 1.5Z" />
        <path d="M53 6C55 3.5 58 3.5 60 6C62 8.5 65 8.5 67 6" />
      </>
    ),
  },
  /* long rule – lotus – long rule */
  lotus: {
    viewBox: '0 0 190 22',
    paths: (
      <>
        <path d="M2 13H74M116 13H188" />
        <path d="M95 2C90 7 90 13 95 18C100 13 100 7 95 2Z" />
        <path d="M84 6C83 12 88 17 95 18C102 17 107 12 106 6C102 8 100 11 99 14M84 6C88 8 90 11 91 14" />
        <path d="M78 12C82 17 89 19 95 18C101 19 108 17 112 12" />
      </>
    ),
  },
  /* short rule – diamond – short rule */
  diamond: {
    viewBox: '0 0 120 12',
    paths: (
      <>
        <path d="M4 6H52M68 6H116" />
        <path d="M60 2L64 6L60 10L56 6Z" />
      </>
    ),
  },
};

/** Gold ornamental rule used between blocks of text. */
export default function Divider({ variant = 'flourish', className = '' }) {
  const { viewBox, paths } = ORNAMENTS[variant];

  return (
    <svg
      className={`divider divider--${variant} ${className}`}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths}
    </svg>
  );
}
