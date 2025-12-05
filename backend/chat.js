// backend/chat.js
const { Server } = require('socket.io');

function setupChat(server) {
  const io = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST']
    }
  });

  io.on('connection', (socket) => {
    console.log('Nuevo usuario conectado al chat');

    socket.on('chat:mensaje', (msg) => {
      // Reenviar mensaje a todos
      io.emit('chat:mensaje', msg);
    });

    socket.on('disconnect', () => {
      console.log('Usuario desconectado del chat');
    });
  });
}

module.exports = setupChat;
