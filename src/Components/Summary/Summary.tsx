import React, { useContext } from "react";
import { AppContext } from "../../AppContext";
import classes from "./Summary.module.scss";
import PaperBG from "../PaperBG/PaperBG";
export default function Summary() {
  const blocks = useContext(AppContext)!.sheet.blocks;
  const allHints = blocks.flat().reduce(
    (acc, val) => {
      if (val.correctCode != undefined && val.guess) {
        acc[val.correctCode - 1].push(val.guess);
      }
      return acc;
    },
    [[], [], [], []] as string[][],
  );
  return (
    <div className={classes.container}>
      {allHints.map((hints, i) => (
        <div key={i} className={classes.hints}>
          <div className={classes.header}>
            <PaperBG />
            {i + 1}
          </div>
          <div className={classes.list}>
            <PaperBG />
            {hints.map((x, j) => (
              <p key={j}>{x}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
