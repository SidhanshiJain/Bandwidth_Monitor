import { useState, useEffect } from "react";
import useSocket from "../hooks/useSocket";
import useAlert from "../hooks/useAlert";
import Navbar from "../components/Navbar";
import SpeedMeter from "../components/SpeedMeter";
import NetworkChart from "../components/NetworkChart";
import { motion } from "framer-motion";

const Dashboard = () => {
  const data = useSocket();
  const [dark, setDark] = useState(false);

  useAlert(data?.downloadSpeed);

  // Load theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // Apply theme
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <div>
      <Navbar toggleDark={() => setDark(!dark)} />

      <div className="min-h-screen p-6 pt-28 transition-all duration-500
      bg-gradient-to-br from-blue-100 via-white to-purple-200
      dark:from-black dark:via-gray-900 dark:to-blue-900
      text-gray-800 dark:text-white">

        {/* Heading */}
        <h1 className="text-4xl font-extrabold mb-10 text-center 
        bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
          🚀 Bandwidth Monitor Dashboard
        </h1>

        {/* Speed Meters */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}>
            <SpeedMeter value={data?.downloadSpeed} title="Download Speed" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}>
            <SpeedMeter value={data?.uploadSpeed} title="Upload Speed" />
          </motion.div>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-8">
          <NetworkChart title="Download Trend" speed={data?.downloadSpeed} />
          <NetworkChart title="Upload Trend" speed={data?.uploadSpeed} />
        </div>

      </div>
    </div>
  );
};

export default Dashboard;