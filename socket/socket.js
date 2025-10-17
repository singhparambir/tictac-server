import { Server } from "socket.io";

export const initializeSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL,
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    socket.on("playerMove", (data) => {
      const aiMove = getAIMove(data.board);
      socket.emit("aiMove", aiMove);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};

const getAIMove = (board) => {
  const emptyIndices = board
    .map((cell, index) => (cell === null ? index : null))
    .filter((i) => i !== null);

  if (emptyIndices.length === 0) return null;

  const randomIndex =
    emptyIndices[Math.floor(Math.random() * emptyIndices.length)];

  return randomIndex;
};
