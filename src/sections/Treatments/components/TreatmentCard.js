"use client";

import { useState } from "react";

// One treatment card. The arrow button toggles .open on the card, which slides
// the extra details (.more) open, and turns the button pink.
const TreatmentCard = ({ treatment, index }) => {
  const [open, setOpen] = useState(false);
  const detailsId = `sp${index}`;
  // "Good to know: …" → the part up to the first ":" in bold
  const [, label = "", rest = treatment.more] = treatment.more.match(/^([^:]+:)([\s\S]*)$/) || [];

  return (
    <article className={open ? "sc open" : "sc"}>
      <img src={`/img/${treatment.image}.webp`} alt="" loading="lazy" />
      <h3>{treatment.title}</h3>
      {/* one text node, as in the original (two would shape the text slightly differently) */}
      <span className="who">{`For: ${treatment.who}`}</span>
      <p>{treatment.text}</p>
      <div className="more" id={detailsId}>
        <div>
          <p>
            {label && <b>{label}</b>}
            {rest}
          </p>
        </div>
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={detailsId}
        aria-label={`More about ${treatment.title}`}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </article>
  );
};

export default TreatmentCard;
