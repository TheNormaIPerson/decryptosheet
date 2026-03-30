export interface GuessData {
  guess: string;
  guessCode: number;
  correctCode: number;
}

export interface SheetData {
  blocks: Partial<GuessData>[][];
}

const blockCount = 8;
const guesses = 3;

export const createInitialSheet: () => SheetData = () => {
  const blocks: SheetData["blocks"] = Array.from({ length: blockCount }, () =>
    Array.from({ length: guesses }, () => ({
      guess: "",
      guessCode: undefined,
      correctCode: undefined,
    })),
  );
  return { blocks };
};
export const stringifySheet = (sheet: SheetData) => {
  const blocks = sheet.blocks.map((x) =>
    x.map((g) => [
      g.guess || "", // Keep as "" so the index is preserved
      g.correctCode ?? -1, // Use -1 for "no code"
      g.guessCode ?? -1, // Use -1 for "no code"
    ]),
  );
  return JSON.stringify(blocks);
};
export const loadSheet = (str: string): SheetData | null => {
  try {
    const obj: [string, number, number][][] = JSON.parse(str);

    if (!Array.isArray(obj)) return null;

    const blocks: SheetData["blocks"] = obj.map((row) =>
      row.map(([guess, correct, code]) => ({
        guess: guess || "",
        correctCode: correct === -1 ? undefined : correct,
        guessCode: code === -1 ? undefined : code,
      })),
    );
    return { blocks };
  } catch {
    console.error("Failed to load sheet");
    return null;
  }
};
