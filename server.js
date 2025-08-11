// server.js
const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));

// Store player data
let players = {};

// When a client connects
io.on('connection', (socket) => {
    console.log('A player connected');

    socket.on('join', (data) => {
        if (!players[data.id]) {
            players[data.id] = { money: data.money || 0 };
        }
        io.emit('updatePlayers', players);
    });

    socket.on('updateMoney', (data) => {
        if (players[data.id]) {
            players[data.id].money = data.money;
            io.emit('updatePlayers', players);
        }
    });

    socket.on('disconnect', () => {
        console.log('A player disconnected');
        // Do not delete player data on disconnect
    });
});

// **PORT FIX**: Works locally (3000) or on Railway (process.env.PORT)
const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
