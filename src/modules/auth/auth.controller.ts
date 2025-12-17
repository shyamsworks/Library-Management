import { catchAsync } from "../../utils/CatchAsync";
import { AuthService } from "./auth.service";
import { validateLogin, validateRegister } from "./auth.validation";
import { Request, Response } from "express";

export const AuthController = {
  register: catchAsync(async (req: Request, res: Response) => {
    const error = validateRegister(req.body);
    if (error) return res.status(400).json({ message: error });

    const result = await AuthService.register(req.body);

    res.status(201).json({
      message: "Registration successful",
      data: result,
    });
  }),

  login: catchAsync(async (req: Request, res: Response) => {
    const error = validateLogin(req.body);
    if (error) return res.status(400).json({ message: error });

    const result = await AuthService.login(req.body.email, req.body.password);

    res.cookie("token", result.token, {
      httpOnly: true,
      secure: false, // true only if you use https
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    res.status(200).json({
      message: "Login successful",
      data: result,
    });
  }),
};
