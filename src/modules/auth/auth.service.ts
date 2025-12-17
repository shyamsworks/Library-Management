import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { AppError } from "../../utils/AppError";
import { UserModel } from "../user/user.model";

export const AuthService = {

  register: async (data: any) => {
    const exists = await UserModel.findOne({ email: data.email });
    if (exists) throw new AppError("User already exists", 400);

    const hashed = await bcrypt.hash(data.password, 10);

    const user = await UserModel.create({
      name: data.name,
      email: data.email,
      password: hashed,
      role: "Member"
    });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" }
    );

    return { user, token };
  },

  login: async (email: string, password: string) => {
    const user = await UserModel.findOne({ email });
    if (!user) throw new AppError("Invalid credentials", 401);

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new AppError("Invalid credentials", 401);

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" }
    );

    return { user, token };
  }

};
