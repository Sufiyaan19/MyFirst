const ChatRoom = require('./chatRoom');

// Create a new chat room
const room = new ChatRoom('TYBCA Batch 2023');

// Simulate users joining and sending messages
room.emit('join', 'Alice');

setTimeout(() => {
  room.emit('message', 'Alice', 'Hello everyone!');
}, 1000);

setTimeout(() => {
  room.emit('join', 'Bob');
}, 2000);

setTimeout(() => {
  room.emit('message', 'Bob', 'Hi Alice!');
}, 3000);

setTimeout(() => {
  room.emit('leave', 'Alice');
}, 4000);

setTimeout(() => {
  room.emit('join', 'John');
}, 5000);

setTimeout(() => {
  room.emit('message', 'John', 'Hi Bob!');
}, 6000);

setTimeout(() => {
  room.emit('leave', 'Bob');
}, 7000);

setTimeout(() => {
  room.emit('leave', 'John');
}, 8000);