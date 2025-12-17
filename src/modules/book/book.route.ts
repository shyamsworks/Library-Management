import { Router } from "express";
import { BookController } from "./book.controller";
import { authMiddleware } from "../../middlewares/authMiddleware/verifyToken";
// import { requireRole } from "../../middleware/role.middleware";

const bookRouter = Router();


bookRouter.post("/createbook",authMiddleware, BookController.createBook);
bookRouter.patch("/editbook/:id", BookController.updateBook);
bookRouter.delete("/deletebook/:id", BookController.deleteBook);


bookRouter.get("/getallbooks", BookController.getBooks);
bookRouter.get("/getbooksbyId/:id", BookController.getBookById);

export default bookRouter;
