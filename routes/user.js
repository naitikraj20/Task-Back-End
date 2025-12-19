import express from "express";
import { protect } from "../middleware/auth.js";
import { authorize } from "../middleware/user.js";
import {
  myProfile,
  updateProfile,
  getUsers,
  deleteUser
} from "../controllers/user.js";

const router = express.Router();

router.get("/me", protect, myProfile);
router.put("/me", protect, updateProfile);

router.get("/", protect, getUsers);
router.delete("/:id", protect, authorize("admin"), deleteUser);

export default router;
