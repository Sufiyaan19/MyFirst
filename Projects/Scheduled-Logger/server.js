const http = require('http');
const fs = require('fs');
const { readLog } = require('./reader');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        fs.createReadStream('./dist/index.html').pipe(res);
    } else if (req.url === '/bundle.js') {
        fs.createReadStream('./dist/bundle.js').pipe(res);
    } else if (req.url === '/logs') {
        readLog((err, data) => {
            if (err) {
                res.writeHead(500);
                res.end("Error reading log file.");
            } else {
                res.writeHead(200, { 'Content-Type': 'text/plain' });
                res.end(data);
            }
        });
    } else {
        res.writeHead(404);
        res.end("Not found");
    }
});

server.listen(3000, () => console.log("Server running on http://localhost:3000"));