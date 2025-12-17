import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { errorHandler } from "./middlewares/globalErrorHandler";
import cookieParser from "cookie-parser";
import globalRoutes from "./routers/routes";

export const app = express();

app.use(cors());
app.use(cookieParser());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

app.use('/api', globalRoutes);
app.use(errorHandler)

console.log("Nalanda Backend app.ts connected");