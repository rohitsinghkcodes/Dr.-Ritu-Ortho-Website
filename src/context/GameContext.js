"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

// Opens the braces game pop-up (sections/BracesGame) from anywhere on the page:
// the floating button and the pink "Play the braces game" button in Myth busters.
// playCount goes up on every open; BracesGame restarts the game and opens the
// pop-up each time it changes.
const GameContext = createContext({ playCount: 0, openGame: () => {} });

export const GameProvider = ({ children }) => {
  const [playCount, setPlayCount] = useState(0);
  const openGame = useCallback(() => setPlayCount((count) => count + 1), []);
  const value = useMemo(() => ({ playCount, openGame }), [playCount, openGame]);

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export const useGame = () => useContext(GameContext);
