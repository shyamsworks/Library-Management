import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../../utils/AppError";

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    let token;

    // 1️⃣ Check Authorization Header (Bearer token)
    if (req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    // 2️⃣ If no Bearer token, check Cookie
    if (!token && req.cookies?.token) {
      token = req.cookies.token;
    }

    // 3️⃣ Still no token?
    if (!token) {
      return next(new AppError("Unauthorized: No token found", 401));
    }

    // 4️⃣ Verify token
    const secret = process.env.JWT_SECRET || "secret";
    const decoded = jwt.verify(token, secret) as {
      id: string;
      role: string;
    };

    req.user = decoded;
    next();
  } catch (err) {
    next(new AppError("Invalid or expired token", 401));
  }
};
