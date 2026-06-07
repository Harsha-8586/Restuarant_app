const http = require("http");
const fs = require("fs");
const path = require("path");
const querystring = require("querystring");

const PORT = process.env.PORT || 3000;

const mimeTypes = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

function saveData(filePath, data) {
  let existing = [];

  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, "utf8");

    if (content.trim()) {
      existing = JSON.parse(content);
    }
  }

  existing.push(data);

  fs.writeFileSync(
    filePath,
    JSON.stringify(existing, null, 2)
  );
}

const server = http.createServer((req, res) => {

  if (
    req.method === "POST" &&
    req.url === "/reservation"
  ) {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const formData = querystring.parse(body);

      saveData(
        "./data/reservations.json",
        formData
      );

      res.writeHead(200, {
        "Content-Type": "text/html"
      });

      res.end(`
        <h1>Reservation Successful</h1>
        <a href="/">Back Home</a>
      `);
    });

    return;
  }

  if (
    req.method === "POST" &&
    req.url === "/contact"
  ) {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const formData = querystring.parse(body);

      saveData(
        "./data/contacts.json",
        formData
      );

      res.writeHead(200, {
        "Content-Type": "text/html"
      });

      res.end(`
        <h1>Message Received</h1>
        <a href="/">Back Home</a>
      `);
    });

    return;
  }

  let filePath =
    req.url === "/"
      ? "./public/index.html"
      : "./public" + req.url;

  const ext = path.extname(filePath);

  fs.readFile(filePath, (err, content) => {

    if (err) {

      res.writeHead(404, {
        "Content-Type": "text/html"
      });

      res.end("<h1>404 Not Found</h1>");
      return;
    }

    res.writeHead(200, {
      "Content-Type":
        mimeTypes[ext] || "text/plain"
    });

    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(
    `Server running on http://localhost:${PORT}`
  );
});
