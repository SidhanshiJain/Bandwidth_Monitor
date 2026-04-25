const { getNetworkStats } = require("../services/networkService");

const fetchNetworkData = async (req, res) => {
  try {
    const data = await getNetworkStats();
    res.json(data);
  } catch {
    res.status(500).json({ error: "Error fetching data" });
  }
};

module.exports = { fetchNetworkData };