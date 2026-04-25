const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const routes = require("./routes/networkRoutes");
const setupSocket = require("./sockets/networkSocket");

const app = express();
app.use(cors());
app.use("/api", routes);

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

setupSocket(io);

server.listen(5000, () => {
  console.log("Server running on port 5000");
});