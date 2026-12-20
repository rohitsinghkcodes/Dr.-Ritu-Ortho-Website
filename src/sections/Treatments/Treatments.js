import "./Treatments.css";
import TreatmentCard from "./components/TreatmentCard";
import { treatmentsData } from "../../data/treatmentsData";

// Treatments (#services): six cards, each with a yellow round arrow button
// that opens extra details (TreatmentCard)
const Treatments = () => {
  return (
    <section className="svc" id="services">
      <div className="wrap">
        <div className="head">
          <div>
            <span className="tag">Treatments</span>
            <h2>What I can fix for you</h2>
          </div>
          <p>
            Crooked, crowded or gappy teeth, overbites, underbites and crossbites. Tap the arrow on any card for more
            details.
          </p>
        </div>
        <div className="sgrid" id="sgrid">
          {treatmentsData.map((treatment, index) => (
            <TreatmentCard key={treatment.title} treatment={treatment} index={index} />
          ))}
        </div>
      </div>
      {/* cloud bumps into Daily smile tips */}
      <svg className="sep" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 80V52A81 56 0 0 1 130 52A105 74 0 0 1 300 52A68 48 0 0 1 410 52A118 82 0 0 1 600 52A87 61 0 0 1 740 52A99 69 0 0 1 900 52A74 52 0 0 1 1020 52A112 78 0 0 1 1200 52V80Z"
          fill="#d73973"
        />
      </svg>
    </section>
  );
};

export default Treatments;
