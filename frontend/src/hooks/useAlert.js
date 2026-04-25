import { useEffect, useRef } from "react";

const useAlert = (speed) => {
  const hasShown = useRef(false);

  useEffect(() => {
    if (!speed || hasShown.current) return;

    const mbps = speed / 1024 / 1024;

    if (mbps < 1) {
      alert("⚠️ Internet speed is very low!");
      hasShown.current = true; // 👈 never show again
    }

  }, [speed]);
};

export default useAlert;