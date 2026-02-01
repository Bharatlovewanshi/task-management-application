import express from "express";
import cors from "cors";

import authRoutes from "./src/routes/auth.routes.js";
import taskRoutes from "./src/routes/task.routes.js";
import { errorMiddleware } from "./src/middleware/error.middleware.js";

const app = express();

//Global middlewares
app.use(cors());
app.use(express.json());

//Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Task Manager API is running" });
});

//Error handling middleware
app.use(errorMiddleware);

export default app;
