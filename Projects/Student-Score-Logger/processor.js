function parseScores(data) {
    const lines = data.trim().split('\n');
    const scores = lines.map(line => {
        const [name, score] = line.split(':');
        return { name: name.trim(), score: parseInt(score.trim()) };
    });
    return scores;
}

function getAverage(scores) {
    const total = scores.reduce((sum, entry) => sum + entry.score, 0);
    return (total / scores.length).toFixed(2);
}

module.exports = { parseScores, getAverage };
