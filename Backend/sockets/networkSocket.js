const { getNetworkStats } = require("../services/networkService");

const setupSocket = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected");

    const interval = setInterval(async () => {
      const data = await getNetworkStats();
      socket.emit("networkData", data);
    }, 1000);

    socket.on("disconnect", () => clearInterval(interval));
  });
};

module.exports = setupSocket;