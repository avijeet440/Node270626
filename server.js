const http = require("http")
const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-type": "text/html" })
    res.write("<h2>Hello this is our node js sever</h2>")
    res.end();

})
server.listen(5000, () => {
    console.log("server is running")
})