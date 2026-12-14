const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const bikes = require("./bikes");

require("dotenv").config();
const port = Number(process.env.PORT);
const publicFiles = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/styles.css": ["styles.css", "text/css; charset=utf-8"],
  "/script.js": ["script.js", "text/javascript; charset=utf-8"],
  "/images/city.svg": ["images/city.svg", "image/svg+xml"],
  "/images/kids.svg": ["images/kids.svg", "image/svg+xml"],
  "/images/mountain.svg": ["images/mountain.svg", "image/svg+xml"],
};

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(data));
}

const server = http.createServer((request, response) => {
  const [pathname] = request.url.split("?");

  if (request.method === "GET" && Object.hasOwn(publicFiles, pathname)) {
    const [fileName, contentType] = publicFiles[pathname];
    const filePath = path.join(__dirname, "public", fileName);

    fs.readFile(filePath, (error, content) => {
      if (error) {
        console.error(error);
        return sendJson(response, 500, { message: "Ошибка сервера" });
      }

      response.writeHead(200, { "Content-Type": contentType });
      response.end(content);
    });

    return;
  }

  if (pathname === "/bikes") {
    if (request.method === "GET") {
      return sendJson(response, 200, bikes);
    }

    response.setHeader("Allow", "GET");
    return sendJson(response, 405, { message: "Метод не поддерживается" });
  }

  return sendJson(response, 404, { message: "Маршрут не найден" });
});

server.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});