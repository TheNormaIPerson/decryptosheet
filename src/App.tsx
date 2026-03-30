import { useEffect, useState } from "react";
import Sheet from "./Components/Sheet/Sheet";

import { AppContext, type IAppContext } from "./AppContext";
import { produce } from "immer";
import {
  createInitialSheet,
  loadSheet,
  stringifySheet,
  type SheetData,
} from "./Sheet";
import Modal from "./Components/Modal/Modal";
import classes from "./app.module.scss";
import Settings from "./Pages/Settings/settings";
export default function App() {
  const [white, setWhite] = useState<SheetData>(() => {
    const saved = localStorage.getItem("white");
    return (saved && loadSheet(saved)) || createInitialSheet();
  });

  const [black, setBlack] = useState<SheetData>(() => {
    const saved = localStorage.getItem("black");
    return (saved && loadSheet(saved)) || createInitialSheet();
  });
  const [activeSheet, setActiveSheet] =
    useState<IAppContext["activeSheet"]>("W");

  //save white changes
  useEffect(() => {
    localStorage.setItem("white", stringifySheet(white));
  }, [white]);

  //save black changes
  useEffect(() => {
    localStorage.setItem("black", stringifySheet(black));
  }, [black]);

  //Sync multiple tabs for whatever reason
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "white" && e.newValue) {
        const loaded = loadSheet(e.newValue);
        if (loaded) setWhite(loaded);
      }

      if (e.key === "black" && e.newValue) {
        const loaded = loadSheet(e.newValue);
        if (loaded) setBlack(loaded);
      }
    };

    // This event only fires for OTHER tabs, not the current one
    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const update: IAppContext["update"] = (blockIndex, guessIndex, val) => {
    const setter = activeSheet === "W" ? setWhite : setBlack;

    setter(
      produce((draft) => {
        Object.assign(draft.blocks[blockIndex][guessIndex], val);
      }),
    );
  };
  const swapSheet = () => {
    setActiveSheet((old) => (old === "W" ? "B" : "W"));
  };
  const reset = () => {
    localStorage.removeItem("white");
    localStorage.removeItem("black");
    setWhite(createInitialSheet());
    setBlack(createInitialSheet());
    setActiveSheet("W");
  };
  return (
    <div className={classes.container}>
      <AppContext
        value={{
          sheet: activeSheet === "W" ? white : black,
          activeSheet,
          update,
          swapSheet,
          reset,
        }}
      >
        <Modal
          trigger={(props) => (
            <button {...props} className={classes.settings}>
              <span className={classes.rotate}>⚙️</span>
            </button>
          )}
        >
          <Settings />
        </Modal>
        <Sheet />
      </AppContext>
    </div>
  );
}
