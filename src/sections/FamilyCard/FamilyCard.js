import "./FamilyCard.css";

// Family card overlapping the bottom of the hero: "Different smiles, same care"
// with the pink side panel (three patient groups and the "All treatments" link)
const FamilyCard = () => {
  return (
    <div className="over wrap">
      <div className="combo">
        <div className="card1">
          <div className="ch">
            <img
              src="/img/family-kid.webp"
              width="668"
              height="800"
              loading="lazy"
              alt="Cartoon mother in a blue sari walking hand in hand with her grinning son in braces"
            />
          </div>
          <div>
            <span className="tag">For the whole family</span>
            <h3>Different smiles, same care</h3>
            <p>
              From a seven-year-old's first check-up to grandma's big grin, everyone gets the same friendly care and
              plain explanations.
            </p>
          </div>
        </div>
        <div className="panel">
          <div className="it">
            <img src="/img/svc-kids.webp" alt="" />
            <div>
              <b>Kids &amp; teens</b>
              <span>Braces made fun, with tips for school days.</span>
            </div>
          </div>
          <div className="it">
            <img src="/img/svc-ceramic.webp" alt="" />
            <div>
              <b>Working pros</b>
              <span>Ceramic braces and aligners nobody notices.</span>
            </div>
          </div>
          <div className="it">
            <img src="/img/svc-bite.webp" alt="" />
            <div>
              <b>Grown-ups, any age</b>
              <span>Gaps and bites fixed, no matter your age.</span>
            </div>
          </div>
          <a href="#services">
            <i>+</i>All treatments
          </a>
        </div>
      </div>
    </div>
  );
};

export default FamilyCard;
