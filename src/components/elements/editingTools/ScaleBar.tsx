import { useRef } from "react";

interface Props {
  value: number;
  onChange: (value: number) => void;
  label: string;
}

const ScaleBar = ({ value, label, onChange: handleChangingValue }: Props) => {
  
  let maxRange = 200;
  if (label === "grayScale") {
    maxRange = 100;
  }

  const progressBarRef = useRef<HTMLDivElement>(null);

  const increase = () => {
    if (value + 2 <= maxRange) {
      handleChangingValue(value + 2);
    }
  };

  const decrease = () => {
    if (value - 2 >= 0) {
      handleChangingValue(value - 2);
    }
  };

  const handleProgressClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (progressBarRef.current) {
      const rect = progressBarRef.current.getBoundingClientRect();
      const clickX = event.clientX - rect.left;
      const progressBarWidth = rect.width;
      const clickPercentage = (clickX / progressBarWidth) * 100;

      const newValue = Math.round((clickPercentage / 100) * maxRange);

      const clampedValue = Math.max(0, Math.min(newValue, maxRange));

      if (clampedValue !== value) {
        handleChangingValue(clampedValue);
      }
    }
  };

  const currentPercentage = (value / maxRange) * 100;

  return (
    <div className="scalBarDiv">
      <p className="margin-0">{label}</p>

      <div>
        <button onClick={increase}>+</button>
        <div
          ref={progressBarRef}
          className="progressBarContainer"
          onClick={handleProgressClick}
        >
          <div
            className="progressFill"
            style={{ width: `${currentPercentage}%` }}
          ></div>
        </div>
        
        <button onClick={decrease}>-</button>
      </div>

      <p className="margin-0">{value}%</p>
    </div>
  );
};

export default ScaleBar;
