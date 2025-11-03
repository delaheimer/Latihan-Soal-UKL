import express from "express";
import {
  getMonthlySummary,
  analyzeAttendance
} from "../controller/analysis.controller.js";

const app = express.Router();

app.get("/summary/:userId", getMonthlySummary);
app.post("/lihat", analyzeAttendance)

export default app;