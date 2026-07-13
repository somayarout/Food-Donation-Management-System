import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRoutes from "./src/Routes/loginRoutes.js";
import mainRoutes from "./src/Routes/foodRoutes.js";

dotenv.config();
const app = express();


app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: true,
    credentials: true,
}));
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/main", mainRoutes);

export {app}