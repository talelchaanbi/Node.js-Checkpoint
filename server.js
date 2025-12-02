const http = require("http");

// Allow overriding the port via environment variables (useful on hosting).
const PORT = process.env.PORT || 3000;

// Minimal HTTP server that always returns the required HTML snippet.
const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end("<h1>Hello Node!!!!</h1>\n");
});

// Start listening and log a helpful URL for manual testing.
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
