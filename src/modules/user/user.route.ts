import { Router } from "express";
import { UserController } from "./user.controller";
// import { authMiddleware } from "../../middleware/auth.middleware";
// import { requireRole } from "../../middleware/role.middleware";

const userRouter = Router();

// Member: My profile
userRouter.get("/profile", UserController.getMyProfile);

// Admin-only routes
userRouter.get("/getallusers", UserController.getAllUsers);
userRouter.get("/getuserById/:id", UserController.getUserById);
userRouter.patch("/edituser/:id", UserController.updateUser);
userRouter.delete("/deleteuser/:id", UserController.deleteUser);

export default userRouter;


//  authMiddleware, requireRole("Admin") userRouter middlewares