import express from "express";
import { handleWebhook, rawBodyParser } from "../controllers/webhookController.js";

const router = express.Router();

router.post("/", rawBodyParser, handleWebhook);

export default router;
