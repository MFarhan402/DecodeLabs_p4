/**
 * DecodeLabs Project 4 — Containerization with Docker
 * A simple Node.js HTTP server that runs inside a Docker container.
 * This proves "it works on MY machine" because the container IS the machine!
 */

const http = require("http");
const os = require("os");

const PORT = process.env.PORT || 3000;
const HOST = "0.0.0.0";

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "healthy", uptime: process.uptime() }));
    return;
  }

  const info = {
    message: "🐳 Hello from inside a Docker Container!",
    project: "DecodeLabs Project 4 — Containerization with Docker",
    hostname: os.hostname(),
    platform: os.platform(),
    nodeVersion: process.version,
    port: PORT,
    timestamp: new Date().toISOString(),
  };

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(info, null, 2));
});

server.listen(PORT, HOST, () => {
  console.log("╔══════════════════════════════════════════════╗");
  console.log("║  🐳 DecodeLabs Docker Container is RUNNING!  ║");
  console.log("╚══════════════════════════════════════════════╝");
  console.log(`  ➜  Server listening on http://${HOST}:${PORT}`);
  console.log(`  ➜  Hostname : ${os.hostname()}`);
  console.log(`  ➜  Node.js  : ${process.version}`);
  console.log(`  ➜  Platform : ${os.platform()}`);
});
