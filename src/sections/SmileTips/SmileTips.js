"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import "./SmileTips.css";
import { smileTipsData } from "../../data/smileTipsData";

const DAYS = smileTipsData.length;

// Daily smile tips (#week): Monday–Saturday tabs, the tip card with Do /
// Skip it, previous / next arrows with the progress bar, and the day's
// character on the right. Opens on today's weekday (Sunday opens Monday).
const SmileTips = () => {
  // shown: index of the day on show. Every show() counts, so picking the day
  // already on show replays the character's .pop, as before.
  const [view, setView] = useState({ shown: 0, count: 0 });
  const tabRefs = useRef([]);
  const imageRef = useRef(null);
  const current = view.shown;
  const tip = smileTipsData[current];

  const show = useCallback((index) => setView((value) => ({ shown: index, count: value.count + 1 })), []);

  // Today's weekday, after hydration (the server always renders Monday)
  useEffect(() => {
    const day = new Date().getDay();
    show(day >= 1 && day <= 6 ? day - 1 : 0);
  }, [show]);

  // Character pops in on every change; before paint, so the new image never shows without it
  useLayoutEffect(() => {
    const image = imageRef.current;
    image.classList.remove("pop");
    void image.offsetWidth;
    image.classList.add("pop");
  }, [view]);

  const onTabsKeyDown = (event) => {
    let next;
    if (event.key === "ArrowRight") next = (current + 1) % DAYS;
    else if (event.key === "ArrowLeft") next = (current + DAYS - 1) % DAYS;
    else return;
    event.preventDefault();
    show(next);
    tabRefs.current[next].focus();
  };

  return (
    <section className="week" id="week">
      <svg className="doodle" style={{ left: "3%", top: 40, width: 60, height: 60 }}>
        <use href="#ring" />
      </svg>
      <svg className="doodle" style={{ right: "30%", top: 50, width: 30, height: 30 }}>
        <use href="#spark" />
      </svg>
      <svg className="doodle" style={{ left: "46%", bottom: 24, width: 56, height: 60 }}>
        <use href="#tooth" />
      </svg>
      <div className="wrap">
        <div className="wtop">
          <div>
            <span className="tag w">Daily smile tips</span>
            <h2>A whole week of braces life</h2>
          </div>
          <p style={{ margin: 0, maxWidth: "26em", opacity: 0.9 }}>
            A braces tip from Dr. Ritu for every day of the week. Pick a day.
          </p>
        </div>
        <div className="days" role="tablist" id="tabs" aria-label="Days of the week" onKeyDown={onTabsKeyDown}>
          {smileTipsData.map((day, index) => (
            <button
              key={day.day}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`t${index}`}
              aria-selected={index === current}
              tabIndex={index === current ? 0 : -1}
              onClick={() => show(index)}
            >
              <img src={`/img/${day.image}-cut.webp`} alt="" />
              <span>
                <b>{day.day}</b>
                <small>{day.label}</small>
              </span>
            </button>
          ))}
        </div>
        <div className="wk">
          <div className="wcard" role="tabpanel" aria-live="polite">
            <span className="sub" id="dsub">
              {tip.day}
            </span>
            <h3 id="dtitle">{tip.title}</h3>
            <p className="t" id="dtip">
              {tip.tip}
            </p>
            <div className="ds">
              <div className="y">
                <i>✓</i>
                <b>Do</b>
                <span id="ddo">{tip.do}</span>
              </div>
              <div className="n">
                <i>✕</i>
                <b>Skip it</b>
                <span id="dno">{tip.skip}</span>
              </div>
            </div>
            <div className="wnav">
              <button type="button" id="wprev" aria-label="Previous day" onClick={() => show((current + DAYS - 1) % DAYS)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </button>
              <div className="bar">
                <i id="wbar" style={{ width: `${((current + 1) / DAYS) * 100}%` }} />
              </div>
              <span id="wcount">{`Day ${current + 1} of ${DAYS}`}</span>
              <button type="button" id="wnext" aria-label="Next day" onClick={() => show((current + 1) % DAYS)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
          <div className="wch">
            <img
              ref={imageRef}
              id="dimg"
              className="stk"
              src={`/img/${tip.image}-cut.webp`}
              width="566"
              height="800"
              alt={tip.alt}
            />
          </div>
        </div>
      </div>
      {/* tooth row into Why us */}
      <svg className="sep teeth" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 60V40Q2 8 30 8Q58 8 60 40Q62 8 90 8Q118 8 120 40Q122 8 150 8Q178 8 180 40Q182 8 210 8Q238 8 240 40Q242 8 270 8Q298 8 300 40Q302 8 330 8Q358 8 360 40Q362 8 390 8Q418 8 420 40Q422 8 450 8Q478 8 480 40Q482 8 510 8Q538 8 540 40Q542 8 570 8Q598 8 600 40Q602 8 630 8Q658 8 660 40Q662 8 690 8Q718 8 720 40Q722 8 750 8Q778 8 780 40Q782 8 810 8Q838 8 840 40Q842 8 870 8Q898 8 900 40Q902 8 930 8Q958 8 960 40Q962 8 990 8Q1018 8 1020 40Q1022 8 1050 8Q1078 8 1080 40Q1082 8 1110 8Q1138 8 1140 40Q1142 8 1170 8Q1198 8 1200 40V60Z"
          fill="#ffffff"
        />
      </svg>
    </section>
  );
};

export default SmileTips;
