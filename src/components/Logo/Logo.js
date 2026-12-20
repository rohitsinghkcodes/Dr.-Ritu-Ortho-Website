// Round head + "Dr. Ritu / Orthodontist", in the nav and in the footer
// (footer .logo turns it white, Footer.css)
const Logo = () => {
  return (
    <a className="logo" href="#top">
      <img src="/img/ritu-head.webp" alt="" />
      <span>
        <b>Dr. Ritu</b>
        <small>Orthodontist</small>
      </span>
    </a>
  );
};

export default Logo;
