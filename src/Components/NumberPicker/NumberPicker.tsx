import { useCallback, useState } from "react";
import classes from "./NumberPicker.module.scss";
import { useClickOutside } from "../../Hooks/useClickOutside";
interface NumberPickerProps {
  onPick: (num: number | undefined) => void;
  val: number | undefined;
}

export default function NumberPicker({
  val,
  onPick = () => {},
}: NumberPickerProps) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), [setOpen]);
  const outsideClickRef = useClickOutside<HTMLDivElement>(close);
  return (
    <div
      className={classes.container}
      ref={outsideClickRef}
      onClick={() => setOpen((prev) => !prev)}
    >
      <div className={classes.square}>{val}</div>
      {open && (
        <div className={classes.picks}>
          <>
            <button className={classes.pick} onClick={() => onPick(undefined)}>
              🛇
            </button>
            {Array(4)
              .fill("")
              .map((_, i) => (
                <button
                  key={i}
                  className={
                    classes.pick +
                    " " +
                    (val !== undefined && i === val - 1 && classes.picked)
                  }
                  onClick={() => onPick(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
          </>
        </div>
      )}
    </div>
  );
}
