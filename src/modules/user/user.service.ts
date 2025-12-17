import { UserModel } from "./user.model";
import { AppError } from "../../utils/AppError";

export const UserService = {
  // Admin: Get all users
  getAllUsers: async () => {
    return await UserModel.find().select("-password");
  },

  // Admin: Get single user
  getUserById: async (id: string) => {
    const user = await UserModel.findById(id).select("-password");
    if (!user) throw new AppError("User not found", 404);
    return user;
  },

  // Admin: Update user
  updateUser: async (id: string, data: any) => {
    const user = await UserModel.findByIdAndUpdate(id, data, {
      new: true,
    }).select("-password");
    if (!user) throw new AppError("User not found", 404);
    return user;
  },

  // Admin: Delete user
  deleteUser: async (id: string) => {
    const user = await UserModel.findByIdAndDelete(id);
    if (!user) throw new AppError("User not found", 404);
    return user;
  },

  // Member: Get own profile
  getMyProfile: async (id: string) => {
    const user = await UserModel.findById(id).select("-password");
    if (!user) throw new AppError("User not found", 404);
    return user;
  }
};
