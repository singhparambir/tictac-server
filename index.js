import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import checkoutRoute from "./routes/checkoutRoute.js";
import webhookRoute from "./routes/webhookRoute.js";
import { initializeSocket } from "./socket/socket.js";

dotenv.config();
const app = express();

app.use("/webhook", webhookRoute);


app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());


app.use("/api/checkout", checkoutRoute);

const server = http.createServer(app);
initializeSocket(server);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
