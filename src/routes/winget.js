import express from "express";
import WingetController from "../controllers/WingetController.js";

const router = express.Router();

router.get("/:wingetName", WingetController.getWinget);

export default router;