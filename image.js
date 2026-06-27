const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {

    if (req.url === "/image") {

        const imagePath = path.join(__dirname, "images (20).jpg");

        // console.log(imagePath);

        fs.readFile(imagePath, (err, data) => {

            if (err) {
                console.error(err);
                res.writeHead(404, {
                    "Content-Type": "text/plain"
                });
                return res.end("Image not found");
            }

            res.writeHead(200, {
                "Content-Type": "image/jpeg"
            });

            res.end(data);

        });

    } else {

        res.writeHead(404, {
            "Content-Type": "text/plain"
        });

        res.end("Route not found");

    }

});

server.listen(5000, () => {
    console.log("Server is running");
});