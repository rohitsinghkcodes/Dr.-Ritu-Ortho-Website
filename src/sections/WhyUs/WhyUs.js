"use client";

import { useRef, useState } from "react";
import "./WhyUs.css";

// Why us (#why): four reasons and the two clinic illustrations. Clicking an
// illustration opens it enlarged in the #dlg pop-up, whose × button sits
// above its top-right corner. It closes with ×, a click outside the image, or Esc.
const WhyUs = () => {
  const dialogRef = useRef(null);
  const [image, setImage] = useState({ src: "/img/clinic.webp", alt: "" });

  const openImage = (src, alt) => {
    setImage({ src, alt });
    const dialog = dialogRef.current;
    try {
      dialog.showModal();
    } catch {
      dialog.setAttribute("open", "");
    }
  };

  // a click on the dialog itself (not the image or ×) is a click on the backdrop
  const onDialogClick = (event) => {
    if (event.target === dialogRef.current) dialogRef.current.close();
  };

  return (
    <>
      {/* Image pop-up: kept just before the section, where it was in the page */}
      <dialog id="dlg" ref={dialogRef} onClick={onDialogClick}>
        <img id="dlgImg" src={image.src} alt={image.alt} />
        <button type="button" id="dlgX" aria-label="Close" onClick={() => dialogRef.current.close()}>
          ×
        </button>
      </dialog>

      <section className="why" id="why">
        <div className="wrap">
          <div className="fgrid2">
            <div>
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 10h32v22H22l-8 7v-7H8z" />
                <path d="M16 19h16M16 25h10" />
              </svg>
              <b>Plain words</b>
              <span>Every step explained simply, with your own scans on screen.</span>
            </div>
            <div>
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="24" cy="26" r="14" />
                <path d="M24 18v8l5 4M19 6h10M24 6v6" />
              </svg>
              <b>Quick visits</b>
              <span>Most tune-ups are short in-and-out appointments.</span>
            </div>
            <div>
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M24 40S8 30 8 18a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 12-16 22-16 22z" />
              </svg>
              <b>Gentle with nerves</b>
              <span>Nervous patients and chatty kids are very welcome.</span>
            </div>
            <div>
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="8" y="10" width="32" height="30" rx="4" />
                <path d="M8 18h32M16 6v8M32 6v8M16 27l5 5 10-10" />
              </svg>
              <b>Plans that fit you</b>
              <span>Options that suit your school, office and routine.</span>
            </div>
          </div>
          <div>
            <span className="tag">Why Dr. Ritu</span>
            <h2>
              Straight teeth, <b>zero stress</b>
            </h2>
            <p>
              Orthodontics is the part of dentistry that moves teeth and guides jaws into the right place. That's my
              whole job, and I love it. And no, it won't be done by next Tuesday!
            </p>
            <div className="mini">
              <img
                src="/img/clinic.webp"
                alt="Illustration of Dr. Ritu with a patient in the clinic"
                id="clinicThumb"
                loading="lazy"
                onClick={() =>
                  openImage(
                    "/img/clinic.webp",
                    "Illustration: Dr. Ritu tells a patient that magic takes a little longer than two months"
                  )
                }
              />
              <p>"Two months in? Magic takes a little longer than that!"</p>
            </div>
            <div className="mini">
              <img
                src="/img/drive.webp"
                alt="Illustration of Dr. Ritu driving a patient along a winding road"
                id="driveThumb"
                loading="lazy"
                onClick={() =>
                  openImage(
                    "/img/drive.webp",
                    "Illustration: Dr. Ritu drives a patient along a winding road and says small adjustments make the biggest difference"
                  )
                }
              />
              <p>"Precision is everything. Small adjustments make the biggest difference!"</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyUs;
