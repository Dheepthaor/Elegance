import express from "express";
import {
  createProduct,
  updateProduct,
  deleteProduct,
} from "../../controllers/productController.js";

import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { authorizeRoles } from "../../middlewares/roleMiddleware.js";

const router = express.Router();

// CREATE
router.post(
  "/products",
  authMiddleware,
  authorizeRoles("admin"),
  createProduct
);

// UPDATE
router.put(
  "/products/:id",
  authMiddleware,
  authorizeRoles("admin"),
  updateProduct
);

// DELETE
router.delete(
  "/products/:id",
  authMiddleware,
  authorizeRoles("admin"),
  deleteProduct
);

export default router;
