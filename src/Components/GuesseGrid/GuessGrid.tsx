import classes from "./GuessGrid.module.scss";
import GuessBlock from "../GuessBlock/GuessBlock";

export default function GuessGrid() {
  return (
    <div className={classes.grid}>
      {Array(8)
        .fill("")
        .map((_, i) => (
          <GuessBlock key={i} blockNumber={i + 1} />
        ))}
    </div>
  );
}
