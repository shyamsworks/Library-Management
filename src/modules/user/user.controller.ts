import { Request, Response } from "express";
import { catchAsync } from "../../utils/CatchAsync";
import { UserService } from "./user.service";
import { AuthRequest } from "../../middlewares/authMiddleware/verifyToken";

export const UserController = {
  // Admin: Get all users
  getAllUsers: catchAsync(async (req: Request, res: Response) => {
    const users = await UserService.getAllUsers();
    res.json({ data: users });
  }),

  // Admin: Get single user
  getUserById: catchAsync(async (req: Request, res: Response) => {
    const user = await UserService.getUserById(req.params.id);
    res.json({ data: user });
  }),

  // Admin: Update a user
  updateUser: catchAsync(async (req: Request, res: Response) => {
    const user = await UserService.updateUser(req.params.id, req.body);
    res.json({ message: "User updated", data: user });
  }),

  // Admin: Delete user
  deleteUser: catchAsync(async (req: Request, res: Response) => {
    await UserService.deleteUser(req.params.id);
    res.json({ message: "User deleted" });
  }),

  // Member: Get own profile
  getMyProfile: catchAsync(async (req: AuthRequest, res: Response) => {
    const user = await UserService.getMyProfile(req.user!.id);
    res.json({ data: user });
  }),
};
