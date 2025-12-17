import { Router } from "express";
import { BorrowController } from "./borrow.controller";
import { authMiddleware } from "../../middlewares/authMiddleware/verifyToken";
import { requireRole } from "../../middlewares/authMiddleware/roleBasedAccess";

const router = Router()


router.post("/borrowbook", authMiddleware, requireRole("Member"), BorrowController.borrowBook);


router.post("/return/:id", authMiddleware, BorrowController.returnBook);


router.get("/history/user/:userId", authMiddleware, BorrowController.userHistory);


router.get("/history/book/:bookId", authMiddleware, BorrowController.bookHistory);

export default router