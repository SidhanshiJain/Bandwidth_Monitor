const express = require("express");
const router = express.Router();
const { fetchNetworkData } = require("../controllers/networkController");

router.get("/network", fetchNetworkData);

module.exports = router;