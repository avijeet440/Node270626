const http = require("http")
const fs = require("fs")

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        fs.readFile("index.html", (err, data) => {
            if (err) {
                res.writeHead(404)
                res.end("error loading html file")
            } else {
                res.writeHead(200, { "Content-Type": "text/html" })
                res.end(data)
            }
        })
    }
})
server.listen(5000, () => {
    console.log("Server is running")
})