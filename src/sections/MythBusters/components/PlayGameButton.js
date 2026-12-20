"use client";

import { useGame } from "../../../context/GameContext";

// Pink "Play the braces game" button: opens the game pop-up (BracesGame)
const PlayGameButton = () => {
  const { openGame } = useGame();

  return (
    <button type="button" className="btn b-game" data-play="" onClick={openGame}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="7" width="19" height="11" rx="5.5" />
        <path d="M7 11v3M5.5 12.5h3M15.5 11.5h.01M17.5 13.5h.01" />
      </svg>
      Play the braces game
    </button>
  );
};

export default PlayGameButton;
