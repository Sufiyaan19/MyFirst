const http = require('http');
const fs = require('fs');
const https = require('https');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.end('Welcome to the Stream & Gateway Server!');
    }

    // Route to stream a file
    else if (req.url === '/file') {
        const readStream = fs.createReadStream('./public/sample.txt', 'utf8');
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        readStream.pipe(res);
    }

    // Route to show request headers
    else if (req.url === '/headers') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(req.headers, null, 2));
    }

    // Simple Gateway Route
    else if (req.url === '/proxy') {
        const options = {
            hostname: 'jsonplaceholder.typicode.com',
            path: '/users/1',
            method: 'GET'
        };

        const proxy = https.request(options, (proxyRes) => {
            let data = '';
            proxyRes.on('data', chunk => data += chunk);
            proxyRes.on('end', () => {
                res.setHeader('Content-Type', 'application/json');
                res.end(data);
            });
        });

        proxy.on('error', (err) => {
            res.statusCode = 500;
            res.end('Gateway error: ' + err.message);
        });

        proxy.end();
    }

    // 404 route
    else {
        res.statusCode = 404;
        res.end('Route not found');
    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
