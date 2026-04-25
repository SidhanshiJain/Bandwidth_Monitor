const si = require("systeminformation");
const calculateSpeed = require("../utils/calculateSpeed");

let totalUsage = 0;

const getNetworkStats = async () => {
  const data = await si.networkStats();
  const stats = data[0];

  const speed = calculateSpeed(stats.rx_bytes, stats.tx_bytes);

  totalUsage += speed.download + speed.upload;

  return {
    interface: stats.iface,
    downloadSpeed: speed.download,
    uploadSpeed: speed.upload,
    totalUsage
  };
};

module.exports = { getNetworkStats };