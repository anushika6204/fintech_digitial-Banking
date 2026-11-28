require("dotenv").config();
const app = require("./app");
const port = Number(process.env.PORT || 3001);
const server = app.listen(port, () => console.log(JSON.stringify({ event: "server_started", port })));

function shutdown(signal) {
  console.log(JSON.stringify({ event: "shutdown", signal }));
  server.close(() => process.exit(0));
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
