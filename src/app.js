import express from "express";
import cors from "cors";
import wingetRoutes from "./routes/winget.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Service Manager API is running"
  });
});

app.use("/winget", wingetRoutes);

export { app };