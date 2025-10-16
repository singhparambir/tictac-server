    import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import checkoutRoute from "./routes/checkoutRoute.js";
import webhookRoute from "./routes/webhookRoute.js";

dotenv.config();
const app = express();

// Webhook route (⚠️ Must be before express.json)
app.use("/webhook", webhookRoute);

// Standard middlewares
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

// API routes
app.use("/api/checkout", checkoutRoute);

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
