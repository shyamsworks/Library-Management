import {Router} from "express";
import authRouter from "../modules/auth/auth.route";
import bookRouter from "../modules/book/book.route";
import userRouter from "../modules/user/user.route";
import borrowRouter from "../modules/borrow/borrow.route";

const globalRoutes = Router();

globalRoutes.use("/auth",authRouter)
globalRoutes.use("/books",bookRouter)
globalRoutes.use("/users",userRouter)
globalRoutes.use("/borrow",borrowRouter)

export default globalRoutes