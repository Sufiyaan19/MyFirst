const { writeScore, readScores } = require('./fileManager');
const { parseScores, getAverage } = require('./processor');

const args = process.argv;

if (args.length < 4) {
    console.log("Usage: node app.js <name> <score>");
    process.exit(1);
}

const name = args[2];
const score = parseInt(args[3]);

writeScore(name, score)
    .then((message) => {
        console.log(message);
        return readScores();
    })
    .then((data) => {
        const scores = parseScores(data);
        console.log("All Scores:", scores);
        console.log("Average Score:", getAverage(scores));
    })
    .catch((err) => {
        console.error("Error:", err);
    });
