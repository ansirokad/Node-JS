import express from "express";
import { Register , Login } from "../controllers/useControllers.js";


const router = express.Router();

router.post("/register", Register);
router.get("/login",Login)

export default router;