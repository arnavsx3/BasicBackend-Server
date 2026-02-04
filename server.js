const path = require("path");
const fs = require("fs");
const http = require("http");
const port = 3000;

const server = http.createServer((req, res) => {
  const safePath = path.normalize(req.url).replace(/^(\.\.[\/\\])+/, "");
  const filePath = path.join(
    __dirname,
    safePath === "/" ? "index.html" : safePath,
  );
  const extName = path.extname(filePath);
  const mimeType = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".png": "image/png",
    ".json": "application/json",
  };

  const contentType = mimeType[extName] || "application/octet-stream";

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === "ENOENT") {
        res.writeHead(404, { "content-type": "text/html" });
        res.end("404 - File not found");
      } else {
        res.writeHead(500, { "content-type": "text/plain" });
        res.end("500 - Server error");
      }
    } else {
      res.writeHead(200, { "content-type": contentType });
      res.end(content);
    }
  });
});

server.listen(port, () => {
  console.log(`Server is running on Port: ${port}`);
});
