import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const SpeedMeter = ({ value, title }) => {
  const speed = value ? (value * 8 / 1024 / 1024).toFixed(2) : 0;

  return (
    <div className="p-6 rounded-3xl shadow-xl 
    bg-white/70 dark:bg-white/10 backdrop-blur-xl
    border border-gray-200 dark:border-white/20
    hover:scale-105 transition-all duration-300">

      <h2 className="mb-4 text-lg font-semibold text-center">
        {title}
      </h2>

      <div className="w-44 h-44 mx-auto">
        <CircularProgressbar
          value={speed}
          maxValue={100}
          text={`${speed} Mbps`}
          styles={buildStyles({
            textColor: "#3b82f6",
            pathColor: "#6366f1",
            trailColor: "#e5e7eb",
          })}
        />
      </div>
    </div>
  );
};

export default SpeedMeter;