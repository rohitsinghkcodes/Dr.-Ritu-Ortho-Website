"use client";

import { useCallback, useEffect, useLayoutEffect, useReducer, useRef, useState } from "react";
import "./BracesGame.css";
import { useGame } from "../../context/GameContext";
import { ArrowIcon, StarIcon } from "../../components/ButtonIcons/ButtonIcons";
import { GAME_TIP, answerFeedback, endMessage, foodsData } from "../../data/gameData";

const TOTAL = foodsData.length;
const SWIPE_PX = 90; // drag further than this to answer
const SAFE_FOODS = foodsData.filter((food) => food.safe).map((food) => food.name).join(", ");
const SKIP_FOODS = foodsData.filter((food) => !food.safe).map((food) => food.name).join(", ");

const shuffle = (items) => {
  for (let k = items.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    [items[k], items[j]] = [items[j], items[k]];
  }
  return items;
};

// round goes up on every (re)start; order: food indexes in play order;
// results[k]: food k answered right or wrong
const initialGame = {
  round: 0,
  order: foodsData.map((_, k) => k),
  index: 0,
  score: 0,
  streak: 0,
  results: [],
  finished: false,
  feedback: { tone: "", text: GAME_TIP },
};

const gameReducer = (state, action) => {
  switch (action.type) {
    case "start":
      return { ...initialGame, round: state.round + 1, order: action.order };
    case "answer": {
      const food = foodsData[state.order[state.index]];
      const results = [...state.results];
      results[state.index] = action.ok;
      return {
        ...state,
        results,
        score: action.ok ? state.score + 1 : state.score,
        streak: action.ok ? state.streak + 1 : 0,
        feedback: { tone: action.ok ? "good" : "bad", text: answerFeedback(food, action.ok) },
      };
    }
    case "next":
      if (state.index + 1 >= TOTAL) return { ...state, finished: true };
      return { ...state, index: state.index + 1 };
    default:
      return state;
  }
};

// "Feed the braces kid!" pop-up (#game) and the floating "Play the braces
// game" button (#fab). Every open restarts the game with the foods in a new
// random order. Swipe the food card right (Safe) or left (Skip), or use the
// buttons, or the arrow keys while the pop-up is open. The pop-up is one
// column: score, food card, buttons and feedback line.
const BracesGame = () => {
  const { playCount, openGame } = useGame();
  const [game, dispatch] = useReducer(gameReducer, initialGame);
  const dialogRef = useRef(null);
  const cardRef = useRef(null);
  const safeStampRef = useRef(null);
  const skipStampRef = useRef(null);
  const busyRef = useRef(false); // card flying away, answers wait
  const enterRef = useRef(false); // next card pops in (after an answer) or just shows (new round)
  const dragRef = useRef({ startX: null, dx: 0 });
  const timerRef = useRef(null);
  const preloadedRef = useRef(false); // food pictures already fetched
  const [fabAway, setFabAway] = useState(false); // floating button hidden over the footer

  // The floating button steps aside while the footer is on screen, so it
  // never covers the footer's social icons or its right-aligned copyright
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setFabAway(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const food = foodsData[game.order[game.index]];
  const [endTitle, endText] = endMessage(game.score);

  const start = useCallback(() => {
    enterRef.current = false;
    dispatch({ type: "start", order: shuffle(foodsData.map((_, k) => k)) });
  }, []);

  // Opened from the floating button or Myth busters: restart, then open,
  // before paint so the pop-up never shows the last round
  useLayoutEffect(() => {
    if (!playCount) return;
    start();
    const dialog = dialogRef.current;
    try {
      dialog.showModal();
    } catch {
      dialog.setAttribute("open", "");
    }
  }, [playCount, start]);

  // The first time the game opens, fetch every food picture so each card
  // shows its picture as soon as it pops in
  useEffect(() => {
    if (!playCount || preloadedRef.current) return;
    preloadedRef.current = true;
    foodsData.forEach((item) => {
      if (item.img) new Image().src = item.img;
    });
  }, [playCount]);

  // Each new food: stamps hidden, card back in the middle. After an answer
  // it pops in from small; at the start of a round it just comes back.
  useLayoutEffect(() => {
    const card = cardRef.current;
    safeStampRef.current.style.opacity = 0;
    skipStampRef.current.style.opacity = 0;
    if (enterRef.current) {
      enterRef.current = false;
      card.style.transition = "none";
      card.style.transform = "scale(.85)";
      card.style.opacity = 0;
      void card.offsetWidth;
      card.style.transition = "";
    }
    card.style.transform = "";
    card.style.opacity = 1;
  }, [game.round, game.index]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // say: 1 = Safe, 0 = Skip it
  const answer = useCallback(
    (say) => {
      if (busyRef.current || game.finished) return;
      busyRef.current = true;
      const current = foodsData[game.order[game.index]];
      const ok = (say === 1) === current.safe;
      const isLast = game.index + 1 >= TOTAL;
      dispatch({ type: "answer", ok });

      // stamp, and the card flies off to the side picked
      const card = cardRef.current;
      (say === 1 ? safeStampRef : skipStampRef).current.style.opacity = 1;
      card.style.transform = `translateX(${say === 1 ? 140 : -140}%) rotate(${say === 1 ? 18 : -18}deg)`;
      card.style.opacity = 0;

      timerRef.current = setTimeout(() => {
        busyRef.current = false;
        if (!isLast) enterRef.current = true;
        dispatch({ type: "next" });
      }, 420);
    },
    [game.finished, game.index, game.order]
  );

  // Left / right arrow keys answer, only while the pop-up is open
  useEffect(() => {
    const onKeyDown = (event) => {
      if (!dialogRef.current.open) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        answer(1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        answer(0);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [answer]);

  const onCardPointerDown = (event) => {
    if (busyRef.current) return;
    dragRef.current = { startX: event.clientX, dx: 0 };
    cardRef.current.classList.add("drag");
    cardRef.current.setPointerCapture(event.pointerId);
  };

  const onCardPointerMove = (event) => {
    const drag = dragRef.current;
    if (drag.startX == null) return;
    drag.dx = event.clientX - drag.startX;
    cardRef.current.style.transform = `translateX(${drag.dx}px) rotate(${drag.dx / 14}deg)`;
    safeStampRef.current.style.opacity = Math.max(0, drag.dx / 120);
    skipStampRef.current.style.opacity = Math.max(0, -drag.dx / 120);
  };

  const onCardPointerUp = () => {
    const drag = dragRef.current;
    if (drag.startX == null) return;
    cardRef.current.classList.remove("drag");
    drag.startX = null;
    if (Math.abs(drag.dx) > SWIPE_PX) answer(drag.dx > 0 ? 1 : 0);
    else {
      cardRef.current.style.transform = "";
      safeStampRef.current.style.opacity = 0;
      skipStampRef.current.style.opacity = 0;
    }
  };

  const closeGame = () => dialogRef.current.close();

  // a click on the dialog itself is a click on the backdrop
  const onDialogClick = (event) => {
    if (event.target === dialogRef.current) closeGame();
  };

  // 12-part progress: answered right / wrong, the current food in yellow;
  // at the end every part shows its result
  const segmentClass = (k) => {
    if (game.finished || k < game.index) return game.results[k] ? "ok" : "no";
    return k === game.index ? "cur" : "";
  };

  return (
    <>
      <dialog id="game" aria-labelledby="gtitle" ref={dialogRef} onClick={onDialogClick}>
        <div className="ghead">
          <div style={{ flex: 1 }}>
            <span className="tag">Mini game</span>
            <h2 id="gtitle">Feed the braces kid!</h2>
            <p>Swipe right or tap Safe if it's braces-friendly. Swipe left or tap Skip if it isn't.</p>
          </div>
          <button type="button" className="gx" id="gclose" aria-label="Close game" onClick={closeGame}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="ginner">
          <div className="board">
            <div className="hud">
              <span className="chip">
                Score <b id="gs">{game.score}</b>
              </span>
              <span className="chip st">
                Streak <b id="gk">{game.streak}</b>
              </span>
              <span className="chip">
                Food <b id="gn">{game.index + 1}</b>
                {`/${TOTAL}`}
              </span>
              <div className="segs" id="segs">
                {foodsData.map((item, k) => (
                  <i key={item.name} className={segmentClass(k)} />
                ))}
              </div>
            </div>
            <div className="arena" id="arena">
              <span className="hint hl">← Skip</span>
              <span className="hint hr">Safe →</span>
              <div
                ref={cardRef}
                className={food.img ? "fcard has-img" : "fcard"}
                id="fcard"
                role="group"
                aria-label="Current food"
                style={{ "--c": food.color }}
                onPointerDown={onCardPointerDown}
                onPointerMove={onCardPointerMove}
                onPointerUp={onCardPointerUp}
                onPointerCancel={onCardPointerUp}
              >
                <span ref={safeStampRef} className="stamp s1">
                  SAFE!
                </span>
                <span ref={skipStampRef} className="stamp s2">
                  SKIP!
                </span>
                <span className="tg" id="ftag">
                  {food.tag}
                </span>
                {food.img && (
                  <img className="fimg" src={food.img} alt="" draggable={false} loading="lazy" />
                )}
                <span className="nm" id="fname">
                  {food.name}
                </span>
                <span className="q">Braces-safe?</span>
              </div>
            </div>
            <div className="acts">
              <button type="button" className="no" id="bno" onClick={() => answer(0)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
                Skip it
              </button>
              <button type="button" className="ok" id="bok" onClick={() => answer(1)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
                Safe
              </button>
            </div>
            <p className={game.feedback.tone ? `fb ${game.feedback.tone}` : "fb"} id="fb" aria-live="polite">
              {game.feedback.text}
            </p>
            <div className={game.finished ? "end on" : "end"} id="end">
              <div className="big" id="escore">{`${game.score}/${TOTAL}`}</div>
              <h3 id="etitle">{endTitle}</h3>
              <p id="etext">{endText}</p>
              <div className="cheat">
                <div className="y">
                  <b>Braces-safe</b>
                  <span id="cy">{SAFE_FOODS}</span>
                </div>
                <div className="n">
                  <b>Skip it</b>
                  <span id="cn">{SKIP_FOODS}</span>
                </div>
              </div>
              <button className="btn" type="button" id="again" onClick={start}>
                <StarIcon />
                <span>Play again</span>
                <ArrowIcon />
              </button>
            </div>
          </div>
        </div>
      </dialog>

      <button type="button" className={fabAway ? "fab away" : "fab"} id="fab" aria-haspopup="dialog" onClick={openGame}>
        <img src="/img/food-kid.webp" alt="" />
        <span>
          Play the
          <br />
          braces game
        </span>
      </button>
    </>
  );
};

export default BracesGame;
