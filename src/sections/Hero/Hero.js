import "./Hero.css";
import { ArrowIcon, StarIcon } from "../../components/ButtonIcons/ButtonIcons";

// Hero (#top): pink header with the floating cartoon Dr. Ritu and two badges.
// Hero.css also holds .cta (button row, used again in Smile plan and Myth
// busters) and .stk (white sticker outline, used again in Daily smile tips).
const Hero = () => {
  return (
    <header className="hero" id="top">
      <svg className="doodle" style={{ left: "4%", top: 60, width: 70, height: 70 }}>
        <use href="#ring" />
      </svg>
      <svg className="doodle" style={{ left: "42%", top: 40, width: 34, height: 34 }}>
        <use href="#spark" />
      </svg>
      <svg className="doodle" style={{ right: "6%", top: 90, width: 60, height: 64 }}>
        <use href="#tooth" />
      </svg>
      <svg className="doodle" style={{ left: "47%", bottom: 200, width: 28, height: 28 }}>
        <use href="#spark" />
      </svg>
      <svg className="doodle" style={{ right: "3%", bottom: 230, width: 110, height: 40 }}>
        <use href="#brush" />
      </svg>
      <div className="wrap">
        <div className="txt">
          <span className="tag w">Orthodontist · Braces &amp; aligners</span>
          <h1>
            Smiles under <span>construction!</span>
          </h1>
          <p>
            Hi, I'm Dr. Ritu Kumari. I straighten teeth, fix bites and keep your braces journey on the right track, for
            kids, teens and grown-ups. Brace yourself, it's going to be fun.
          </p>
          <div className="cta">
            <a className="btn" href="#book">
              <StarIcon />
              <span>Book a visit</span>
              <ArrowIcon />
            </a>
          </div>
        </div>
        <div className="stage">
          <img
            id="heroImg"
            className="float stk"
            src="/img/ritu-hero.webp"
            width="458"
            height="800"
            alt="Cartoon Dr. Ritu in maroon scrubs, waving and holding a giant toothbrush"
          />
          <div className="hb bA">Braces &amp; aligners</div>
          <div className="hb bB">Kids to grandparents</div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
