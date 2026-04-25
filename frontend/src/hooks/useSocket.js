import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const useSocket = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    socket.on("networkData", (data) => {
      setData(data);
    });

    return () => socket.off("networkData");
  }, []);

  return data;
};

export default useSocket;