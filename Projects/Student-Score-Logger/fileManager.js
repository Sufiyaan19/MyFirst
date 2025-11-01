const fs = require('fs');
const path = 'scores.txt';

function writeScore(name, score) {
    const line = `${name}: ${score}\n`;
    return new Promise((resolve, reject) => {
        fs.appendFile(path, line, (err) => {
            if (err) reject("Error writing score.");
            else resolve("Score saved successfully.");
        });
    });
}

function readScores() {
    return new Promise((resolve, reject) => {
        fs.readFile(path, 'utf8', (err, data) => {
            if (err) reject("Error reading scores.");
            else resolve(data);
        });
    });
}

module.exports = { writeScore, readScores };