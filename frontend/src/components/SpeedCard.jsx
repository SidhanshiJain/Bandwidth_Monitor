import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const SpeedMeter = ({ value, title }) => {
  const speed = value ? (value / 1024 / 1024).toFixed(2) : 0;

  return (
    <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl text-center shadow-xl">
      <h2 className="text-gray-300 mb-4">{title}</h2>

      <div className="w-40 h-40 mx-auto">
        <CircularProgressbar
          value={speed}
          maxValue={100}
          text={`${speed} Mbps`}
          styles={buildStyles({
            textColor: "#fff",
            pathColor: "#38bdf8",
            trailColor: "#1f2937",
          })}
        />
      </div>
    </div>
  );
};

export default SpeedMeter;