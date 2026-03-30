import { useContext } from "react";
import NumberPicker from "../NumberPicker/NumberPicker";
import PaperBG from "../PaperBG/PaperBG";
import classes from "./GuessBlock.module.scss";
import { AppContext } from "../../AppContext";

interface GuessBlockProps {
  blockNumber: number;
}

export default function GuessBlock({ blockNumber }: GuessBlockProps) {
  const ctx = useContext(AppContext)!;
  const blockInfo = ctx.sheet.blocks[blockNumber - 1];

  return (
    <div className={classes.guessBlock}>
      <div className={classes.header}>
        <div className={classes.left}>
          <PaperBG />
          <span>#0{blockNumber}</span>
        </div>
        <div className={classes.right}>
          <PaperBG />
          <span>?</span>

          <span className={classes.floppy} />
        </div>
      </div>
      <div className={classes.body}>
        <PaperBG />
        {blockInfo.map((x, i) => (
          <div className={classes.guess} key={i}>
            <input
              type="text"
              value={x.guess}
              onChange={(e) =>
                ctx.update(blockNumber - 1, i, { guess: e.target.value })
              }
            />
            <div className={classes.controls}>
              <NumberPicker
                val={x.guessCode}
                onPick={(val) =>
                  ctx.update(blockNumber - 1, i, { guessCode: val })
                }
              />
              <NumberPicker
                val={x.correctCode}
                onPick={(val) =>
                  ctx.update(blockNumber - 1, i, { correctCode: val })
                }
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
