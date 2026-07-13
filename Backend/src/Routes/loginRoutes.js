import express from "express";
import { register, login, logout, getMe, updateProfile } from "../Controllers/auth.controller.js";
import { verifyJWT } from "../Middlewares/verifyAuth.js";
import { upload } from "../Middlewares/multer.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.put("/update", verifyJWT,upload.single("avatarImg"),updateProfile);
router.get("/me", verifyJWT, getMe);

export default router;
