import express from "express";
import {
  createAttendance,
  getAttendanceHistory
} from "../controller/attendance.controller.js";

const app = express();

app.post("/add", createAttendance); // POST /api/attendance
app.get("/history/:userId", getAttendanceHistory); // GET /api/attendance/history/:user_id

export default app;
