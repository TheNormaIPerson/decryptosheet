import { createContext } from "react";
import { type SheetData, type GuessData } from "./Sheet";

type sheetColors = "W" | "B";

export interface IAppContext {
  sheet: SheetData;
  activeSheet: sheetColors;
  update: (
    blockIndex: number,
    guessIndex: number,
    payload: Partial<GuessData>,
  ) => void;
  swapSheet: () => void;
  reset: () => void;
}

export const AppContext = createContext<IAppContext | null>(null);
