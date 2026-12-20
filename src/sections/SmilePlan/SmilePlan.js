import "./SmilePlan.css";
import { ArrowIcon, StarIcon } from "../../components/ButtonIcons/ButtonIcons";

// Smile plan (#plan): three steps with dashed arrows, and the jumping boy on
// the yellow blob. The two arrow <svg>s come before the steps on purpose: the
// .st:nth-child() colours in SmilePlan.css count them.
const SmilePlan = () => {
  return (
    <section className="plan" id="plan">
      <div className="wrap">
        <div>
          <span className="tag">How it works</span>
          <h2>
            Your smile plan in <b>3 easy steps</b>
          </h2>
          <p style={{ color: "var(--soft)", maxWidth: "34em" }}>
            Treatment usually runs from several months to about two years. Here's the whole adventure, start to finish.
          </p>
          <div className="steps">
            <svg className="arrow a1" viewBox="0 0 120 40" aria-hidden="true">
              <path d="M4 30Q60 -4 112 22" fill="none" stroke="#d73973" strokeWidth="2" strokeDasharray="5 6" />
              <path d="M104 14l9 8-11 3" fill="none" stroke="#d73973" strokeWidth="2" />
            </svg>
            <svg className="arrow a2" viewBox="0 0 120 40" aria-hidden="true">
              <path d="M4 10Q60 44 112 18" fill="none" stroke="#d73973" strokeWidth="2" strokeDasharray="5 6" />
              <path d="M102 12l11 5-8 9" fill="none" stroke="#d73973" strokeWidth="2" />
            </svg>
            <div className="st">
              <div className="ic">
                <img src="/img/step-checkup.webp" alt="Dr. Ritu checking a little girl's teeth" />
              </div>
              <b>Say hi</b>
              <span>A friendly check-up, photos and scans</span>
            </div>
            <div className="st">
              <div className="ic">
                <img src="/img/step-braces.webp" alt="Dr. Ritu adjusting a boy's braces" />
              </div>
              <b>Braces time</b>
              <span>Braces or aligners, quick tune-ups every few weeks</span>
            </div>
            <div className="st">
              <div className="ic">
                <img src="/img/step-reveal.webp" alt="A girl admiring her new straight smile in a mirror" />
              </div>
              <b>Big reveal</b>
              <span>Cameras out, then a retainer keeps it perfect</span>
            </div>
          </div>
          <div className="cta">
            <a className="btn" href="#book">
              <StarIcon />
              <span>Start step one</span>
              <ArrowIcon />
            </a>
            <a className="btn" href="#faq">
              <StarIcon />
              <span>Got questions?</span>
              <ArrowIcon />
            </a>
          </div>
        </div>
        <div className="blobart">
          <svg className="b" viewBox="0 0 500 500" preserveAspectRatio="none" aria-hidden="true">
            <path d="M410 70c60 50 80 150 50 230s-110 160-210 170S60 430 40 330 40 120 120 60 350 20 410 70z" fill="#ffd43b" />
            <path d="M450 330c20 70-30 140-100 150s-90-40-60-90 140-130 160-60z" fill="#d73973" opacity=".9" />
          </svg>
          <svg className="lf" style={{ left: "6%", top: "8%", width: 40, height: 40 }}>
            <use href="#spark" />
          </svg>
          <svg className="lf" style={{ right: "4%", top: "20%", width: 54, height: 58 }}>
            <use href="#tooth" />
          </svg>
          <img
            src="/img/plan-hero.webp"
            width="563"
            height="800"
            loading="lazy"
            alt="Cartoon boy with curly hair jumping for joy, showing braces with colourful bands"
          />
        </div>
      </div>
      {/* soft wave into Treatments */}
      <svg className="sep" viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70V44C150 14 300 6 470 34S790 72 960 34 1130 0 1200 28V70Z" fill="#fff4f8" />
      </svg>
    </section>
  );
};

export default SmilePlan;
