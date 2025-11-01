const fs = require('fs');
const cron = require('node-cron');

cron.schedule('*/10 * * * * *', () => {
    const now = new Date().toISOString();
    fs.appendFile('log.txt', `${now}\n`, err => {
        if (err) console.error("Failed to log time:", err);
    });
});