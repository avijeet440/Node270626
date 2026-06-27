const http = require("http")
const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" })
        res.write("<h3> Home Page </h3>");
        res.end();
    } else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" })
        res.write("<h3> About Page </h3>");
        res.end();
    } else if (req.url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/html" })
        res.write("<h3>Contact Page</h3>");
        res.end();
    } else {
        res.writeHead(404, { "Content-Type": "text/html" })
        res.write("404 not found");
        res.end();
    }
    res.end();
})
server.listen(5000, () => {
    console.log("Server has been created")
});