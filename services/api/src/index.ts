import http from "node:http";
import { config } from "./config.js";
import { createApp } from "./app.js";
import { attachSocket } from "./socket/server.js";

const app = createApp();
const server = http.createServer(app);

attachSocket(server);

server.listen(config.port, () => {
  console.log(`Megoo API http://localhost:${config.port} (REST /v1, WS same origin)`);
});
