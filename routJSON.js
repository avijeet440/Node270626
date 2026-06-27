const http = require("http");

const server = http.createServer((req, res) => {
    if (req.url === "/api") {
        let user = {
            name: "Avijeet",
            age: 26,
            profession: "Developer"
        }
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(user))
    } else {
        res.writeHead(404, {
            "Content-Type": "text/plain"
        });

        res.end("404 Not Found");
    }
})
server.listen(5000, () => {
    console.log("server is running")
})