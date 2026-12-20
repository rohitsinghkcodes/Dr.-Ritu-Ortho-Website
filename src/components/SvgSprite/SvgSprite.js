// Hidden SVG sprite, rendered once at the top of <body> (app/layout.js).
// The doodles in the sections draw these with <use href="#spark"> etc.
const SvgSprite = () => {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <symbol id="spark" viewBox="0 0 40 40">
          <path d="M20 2Q22 18 38 20Q22 22 20 38Q18 22 2 20Q18 18 20 2Z" fill="none" stroke="currentColor" strokeWidth="2" />
        </symbol>
        <symbol id="tooth" viewBox="0 0 60 64">
          <path
            d="M12 10Q12 2 22 3Q30 7 38 3Q48 2 48 10Q50 32 42 58Q38 63 35 57L32 42Q30 38 28 42L25 57Q22 63 18 58Q10 32 12 10Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </symbol>
        <symbol id="ring" viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="18" fill="none" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="30" cy="30" rx="29" ry="8" fill="none" stroke="currentColor" strokeWidth="2" transform="rotate(-20 30 30)" />
        </symbol>
        <symbol id="brush" viewBox="0 0 80 30">
          <rect x="2" y="12" width="56" height="8" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M58 8h18v16H58zM62 8V2M67 8V2M72 8V2" fill="none" stroke="currentColor" strokeWidth="2" />
        </symbol>
      </defs>
    </svg>
  );
};

export default SvgSprite;
