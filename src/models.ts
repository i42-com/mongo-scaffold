import mongoose, { Schema, model } from "mongoose";

// Define models
export interface IUser {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  username: string;
}

declare global {
  namespace Express {
    interface Request {
      user: IUser;
      auth: {
        user: string;
      };
    }
  }
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  username: { type: String, required: true },
});

export const User = model<IUser>("User", userSchema, undefined, {
  overwriteModels: true,
});
