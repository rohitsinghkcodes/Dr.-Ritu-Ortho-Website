// Icons of the yellow .btn buttons: the star before the label (.bs) and the
// arrow after it (.ba). Used as <a className="btn"><StarIcon /><span>…</span><ArrowIcon /></a>.

export const StarIcon = () => (
  <svg
    className="bs"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3l1.8 4.9L19 9.5l-4.4 2.9L16 18l-4-3.2L8 18l1.4-5.6L5 9.5l5.2-1.6z" />
  </svg>
);

export const ArrowIcon = () => (
  <svg
    className="ba"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
