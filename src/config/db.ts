import mongoose from "mongoose";
import { ENV } from "./env";

export const ConnectDB = async () => {
  try {
    if (!ENV.MONGODB_URL) {
      console.log("MongoDB URL Missing");
      return;
    }

    await mongoose.connect(ENV.MONGODB_URL, {
      autoIndex: ENV.NODE_ENV !== "production",
    } as mongoose.ConnectOptions);

    console.log("MongoDB Connected");
  } catch (error) {
    console.log("MongoDB Connection Error");
    process.exit(1);
  }
};
