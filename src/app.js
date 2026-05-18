import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";

// Routes
import userRouter from "./routes/user/auth.js";
import adminProductRoutes from "./routes/admin/adminProductRoutes.js";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

connectDB();

const app = express();

/* ---------- Middlewares ---------- */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://elegance-frontend-pi.vercel.app",
    ],
    credentials: true,
  })
);

/* ---------- Routes ---------- */
app.use("/api/auth", userRouter);
app.use("/api/admin", adminProductRoutes);
app.use("/api/products", productRoutes);

/* ---------- Default Route ---------- */
app.get("/", (req, res) => {
  res.send("API is running...");
});

export default app;
