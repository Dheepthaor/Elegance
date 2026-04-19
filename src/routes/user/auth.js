import express from "express";
import { registerUser } from "../../controllers/user/auth/register.js";
import { loginUser } from "../../controllers/user/auth/login.js";
import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { authorizeRoles } from "../../middlewares/roleMiddleware.js";
import { getUserById } from "../../controllers/admin/getUserById.js";
import { getAllUsers } from "../../controllers/admin/getAllUsers.js";

const userRouter = express.Router();

// Public
userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

// User
userRouter.get(
  "/profile",
  authMiddleware,
  authorizeRoles("user", "admin"),
  (req, res) => {
    res.json({
      message: "User profile",
      user: req.user,
    });
  }
);

// Admin
userRouter.get(
  "/users",
  authMiddleware,
  authorizeRoles("admin"),
  getAllUsers
);

userRouter.get(
  "/user/:id",
  authMiddleware,
  authorizeRoles("admin"),
  getUserById
);

export default userRouter;
