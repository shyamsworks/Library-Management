import { Response, NextFunction } from "express";
import { AuthRequest } from "../authMiddleware/verifyToken";
import { AppError } from "../../utils/AppError";

export const requireRole = (role: "Admin" | "Member") => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError("Unauthorized", 401));
    }

    if (req.user.role !== role) {
      return next(new AppError("Forbidden: Access denied", 403));
    }

    next();
  };
};
