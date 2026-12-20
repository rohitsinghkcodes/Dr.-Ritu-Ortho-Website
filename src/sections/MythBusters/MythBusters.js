import "./MythBusters.css";
import PlayGameButton from "./components/PlayGameButton";
import { ArrowIcon, StarIcon } from "../../components/ButtonIcons/ButtonIcons";

// Myth busters (#myths): four myths around the cape-wearing Dr. Ritu, then
// "Book your first visit" and the pink "Play the braces game" button
const MythBusters = () => {
  return (
    <section className="myths" id="myths">
      <svg className="wave t" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0h1200v30c-150 50-300 50-450 20S450 0 300 30 100 70 0 40z" fill="#fff" />
      </svg>

      <div className="big" aria-hidden="true">
        MYTHS
      </div>
      <div className="wrap">
        <div className="c">
          <span className="tag">Myth busters</span>
          <h2>You don't need any of these</h2>
          <p>Four things people think they need before braces. Spoiler: nope.</p>
        </div>
        <div className="mg">
          <div className="mcol">
            <div className="m">
              <i>1</i>
              <div>
                <s>A perfect age</s>
                <b>Any age works</b>
                <span>Kids, teens and adults can all straighten their teeth.</span>
              </div>
            </div>
            <div className="m">
              <i>2</i>
              <div>
                <s>A mouth of metal</s>
                <b>Go low-key</b>
                <span>Ceramic braces and clear aligners blend right in.</span>
              </div>
            </div>
          </div>
          <div className="mid">
            <img
              src="/img/ritu-myth.webp"
              width="615"
              height="800"
              loading="lazy"
              alt="Cartoon Dr. Ritu as a myth-buster in a pink cape, holding a giant magnifying glass"
            />
          </div>
          <div className="mcol">
            <div className="m">
              <i>3</i>
              <div>
                <s>Nerves of steel</s>
                <b>It's gentle</b>
                <span>Fitting braces is painless; tune-ups mean a few sore days at most.</span>
              </div>
            </div>
            <div className="m">
              <i>4</i>
              <div>
                <s>Hours in the chair</s>
                <b>Quick visits</b>
                <span>Most check-ups are short in-and-out appointments.</span>
              </div>
            </div>
          </div>
        </div>
        <div className="cta">
          <a className="btn" href="#book">
            <StarIcon />
            <span>Book your first visit</span>
            <ArrowIcon />
          </a>
          <PlayGameButton />
        </div>
      </div>
    </section>
  );
};

export default MythBusters;
