import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";
import { useEffect, useState } from "react";

const NetworkChart = ({ speed, title }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    if (speed) {
      setData((prev) => [
        ...prev.slice(-20),
        {
          time: new Date().toLocaleTimeString(),
          speed: (speed * 8 / 1024 / 1024).toFixed(2)
        }
      ]);
    }
  }, [speed]);

  return (
    <div className="p-5 rounded-3xl shadow-xl 
    bg-white/70 dark:bg-white/10 backdrop-blur-xl
    border border-gray-200 dark:border-white/20
    hover:shadow-2xl transition-all duration-300">

      <h2 className="mb-3 font-semibold">{title}</h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="time" hide />
          <YAxis />
          <Tooltip />
          <Line
            dataKey="speed"
            stroke="#6366f1"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default NetworkChart;