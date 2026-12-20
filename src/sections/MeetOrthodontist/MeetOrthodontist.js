import "./MeetOrthodontist.css";
import CardDeck from "./components/CardDeck";

// Meet your orthodontist (#meet): bio, the swipeable card deck (CardDeck) and
// Dr. Ritu's round photo with the "Smile specialist" badge
const MeetOrthodontist = () => {
  return (
    <section className="meet" id="meet">
      <div className="wrap">
        <div>
          <h2>
            Meet your <b>orthodontist</b>
          </h2>
          <p>
            <strong>Dr. Ritu Kumari</strong> is an orthodontics resident doing her MDS at JSS Dental College and
            Hospital, Mysuru, and the first doctor from her village. She cares deeply about making braces and
            orthodontic care friendly, clear and within reach for everyone, including communities that rarely get it.
          </p>
          <p>
            Every patient gets a plain-word explanation of each step, so they always know what's happening and why. No
            jargon, no rush, and plenty of smiles.
          </p>
          <div className="skwrap">
            <CardDeck />
            <div className="skh">
              <span className="hand">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.8-2.4L4.6 15.5a1.6 1.6 0 0 1 2.4-2.1L9 15" />
                </svg>
              </span>
              Swipe the cards
            </div>
          </div>
        </div>
        <div className="pic">
          <div className="ring">
            <img
              src="/img/ritu-photo.webp"
              width="400"
              height="400"
              loading="lazy"
              alt="Photo of Dr. Ritu Kumari smiling in blue scrubs"
            />
          </div>
          <svg className="dd d1" aria-hidden="true">
            <use href="#spark" />
          </svg>
          <svg className="dd d2" aria-hidden="true">
            <use href="#tooth" />
          </svg>
          <svg className="dd d3" aria-hidden="true">
            <use href="#ring" />
          </svg>
          <svg className="dd d4" aria-hidden="true">
            <use href="#spark" />
          </svg>
          <span className="badge">Smile specialist</span>
        </div>
      </div>
      {/* layered wave into Book a visit */}
      <svg className="sep big" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 80V30C200 70 400 0 620 26S1000 70 1200 20V80Z" fill="#ffd6e5" opacity=".9" />
        <path d="M0 80V52C220 20 430 78 680 50S1020 18 1200 48V80Z" fill="#fff4f8" />
      </svg>
    </section>
  );
};

export default MeetOrthodontist;
