const fs = require('fs');

function readLog(callback) {
    fs.readFile('log.txt', 'utf8', (err, data) => {
        if (err) return callback(err, null);
        callback(null, data);
    });
}

module.exports = { readLog };