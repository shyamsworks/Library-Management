import dotenv from "dotenv";
dotenv.config();

export const ENV = {
  PORT: process.env.PORT || "4000",
  MONGODB_URL: process.env.MONGO_URI || "",
  NODE_ENV: process.env.NODE_ENV || "development",
  JWT_SECRET_KEY:process.env.JWT_SECRET_KEY
};
