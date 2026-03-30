import React from "react";
import ClearSheetButton from "../../Components/ClearSheetButton/clearSheetButton";
import classes from "./Settings.module.scss";
import githubIcon from "../../assets/github.svg";
export default function Settings() {
  return (
    <div className={classes.container}>
      <div className={classes.header}>
        <h2>
          <span>Decrypto Sheet</span> - Settings & About
        </h2>
      </div>
      <div className={classes.body}></div>
      <ClearSheetButton />
      <div className={classes.footer}>
        <p>Made with 💜 by TheNormalPerson</p>
        <p className={classes.github}>
          View this project on GitHub and drop a ⭐
        </p>
        <a
          className={classes.github}
          href="https://github.com/TheNormaIPerson/decryptosheet"
          target="_blank"
          rel="noreferrer"
        >
          <img src={githubIcon} />
        </a>
      </div>
    </div>
  );
}
