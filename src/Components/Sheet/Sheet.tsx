import GuessGrid from "../GuesseGrid/GuessGrid";
import Summary from "../Summary/Summary";
import classes from "./Sheet.module.scss";
import dude from "../../assets/dude.png";
import { useContext, useRef, useState } from "react";
import { AppContext } from "../../AppContext";
export default function Sheet() {
  const { swapSheet, activeSheet } = useContext(AppContext)!;

  return (
    <div className={classes.sheet + " " + classes[activeSheet]}>
      <div className={classes.title}>
        <h1>Decrypto</h1>
        <img src={dude} />

        <button className={classes.flip} onClick={swapSheet}>
          <span>🗘</span>
        </button>

        <input />
      </div>
      <GuessGrid />
      <Summary />
    </div>
  );
}
