
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.url === "/api/health") {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: "online",
      app: "AI Creator Studio",
      voiceStudio: "ready for integration",
      videoStudio: "ready for integration"
    }));
    return;
  }

  res.writeHead(200);
  res.end(JSON.stringify({
    message: "AI Creator Studio Server is running!",
    status: "online"
  }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("AI Creator Studio running on port " + PORT);
});
