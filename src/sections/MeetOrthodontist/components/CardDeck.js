"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { meetCardsData } from "../../../data/meetCardsData";

const COUNT = meetCardsData.length;
const FLING_PX = 80; // drag further than this and the card flies to the back
const TAP_PX = 6; // moved less than this: a tap, which also goes to the next card

// Stacked cards (Education, Awards, Training, Community). The top card can be
// dragged / swiped left or right past 80px to fling it to the back, tapped to
// go to the next card, or moved with the arrow keys. The cards behind fan out
// from their data-pos (0 = top … 3), see .sk[data-pos] in MeetOrthodontist.css.
const CardDeck = () => {
  const [top, setTop] = useState(0);
  const cardRefs = useRef([]);
  // drag in progress (startX null = none), card flying off, timer
  const dragRef = useRef({ startX: null, dx: 0 });
  const busyRef = useRef(false);
  const flownRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // Each time the top card changes, every card goes back to the place its
  // data-pos gives it. The card that flew off jumps straight to the back,
  // without a transition, then gets its transition back.
  useLayoutEffect(() => {
    cardRefs.current.forEach((card) => {
      card.style.transform = "";
      card.style.opacity = "";
    });
    const flown = flownRef.current;
    if (flown) {
      void flown.offsetWidth;
      flown.style.transition = "";
      flownRef.current = null;
      busyRef.current = false;
    }
  }, [top]);

  // dir: 1 = right, -1 = left
  const fly = (dir) => {
    if (busyRef.current) return;
    busyRef.current = true;
    const card = cardRefs.current[top];
    card.classList.remove("drag");
    card.style.transform = `translateX(${dir * 130}%) rotate(${dir * 20}deg)`;
    card.style.opacity = 0;
    timerRef.current = setTimeout(() => {
      card.style.transition = "none";
      flownRef.current = card;
      setTop((current) => (current + 1) % COUNT);
    }, 320);
  };

  const onPointerDown = (event) => {
    const card = cardRefs.current[top];
    if (busyRef.current || !card.contains(event.target)) return;
    dragRef.current = { startX: event.clientX, dx: 0 };
    card.classList.add("drag");
    card.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (drag.startX == null) return;
    drag.dx = event.clientX - drag.startX;
    cardRefs.current[top].style.transform = `translateX(${drag.dx}px) rotate(${drag.dx / 16}deg)`;
  };

  const onPointerUp = () => {
    const drag = dragRef.current;
    if (drag.startX == null) return;
    drag.startX = null;
    const card = cardRefs.current[top];
    if (Math.abs(drag.dx) > FLING_PX) fly(drag.dx > 0 ? 1 : -1);
    else {
      card.classList.remove("drag");
      card.style.transform = "";
      if (Math.abs(drag.dx) < TAP_PX) fly(1);
    }
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      fly(event.key === "ArrowRight" ? 1 : -1);
    }
  };

  return (
    <div
      className="stack"
      id="stack"
      aria-live="polite"
      tabIndex={0}
      aria-label="Dr. Ritu highlights, use arrow keys"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    >
      {meetCardsData.map((card, index) => {
        const pos = (index - top + COUNT) % COUNT;
        return (
          <article
            key={card.title}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
            className="sk"
            data-i={index}
            aria-roledescription="card"
            data-pos={pos}
            aria-hidden={pos !== 0}
          >
            <div className="top">
              <i>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {card.icon}
                </svg>
              </i>
              <div>
                <b>{card.title}</b>
                <small>{card.subtitle}</small>
              </div>
            </div>
            <ul>
              {card.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
};

export default CardDeck;
