import { useContext, useState } from "react";
import classes from "./ClearSheetButton.module.scss";
import { AppContext } from "../../AppContext";
export default function ClearSheetButton() {
  const [showConfirm, setShowConfirm] = useState(false);
  const { reset } = useContext(AppContext)!;
  return (
    <div className={classes.container}>
      {showConfirm ? (
        <div className={classes.confirmation}>
          <p className={classes.warning}>
            Do you really want to clear the sheet?
          </p>
          <button onClick={reset}>YES</button>
          <button onClick={() => setShowConfirm(false)}>NO</button>
        </div>
      ) : (
        <button onClick={() => setShowConfirm(true)}>Clear The Sheet</button>
      )}
    </div>
  );
}
