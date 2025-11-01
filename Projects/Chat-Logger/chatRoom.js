const EventEmitter = require('events');
const fs = require('fs');
const path = require('path');

class ChatRoom extends EventEmitter {
  constructor(roomName) {
    super();
    this.roomName = roomName;
    this.logFile = path.join(__dirname, 'chat.log');

    // Event listeners
    this.on('join', this.userJoined);
    this.on('message', this.newMessage);
    this.on('leave', this.userLeft);
  }

  userJoined(username) {
    const log = `${username} joined the chat.\n`;
    console.log(log.trim());
    this.logToFile(log);
  }

  newMessage(username, message) {
    const log = `${username}: ${message}\n`;
    console.log(log.trim());
    this.logToFile(log);
  }

  userLeft(username) {
    const log = `${username} left the chat.\n`;
    console.log(log.trim());
    this.logToFile(log);
  }

  logToFile(log) {
    fs.appendFile(this.logFile, log, (err) => {
      if (err) console.error('Error writing to log file:', err);
    });
  }
}

module.exports = ChatRoom;