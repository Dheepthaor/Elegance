import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// ❌ removed connectDB from here

// Routes
import userRouter from "./routes/user/auth.js";
import adminProductRoutes from "./routes/admin/adminProductRoutes.js";
import productRoutes from "./routes/productRoutes.js";


dotenv.config();

const app = express();

/* ---------- Middlewares ---------- */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "*", // change later after frontend deploy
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
