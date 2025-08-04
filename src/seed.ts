import mongoose from "mongoose";
import { IUser, User } from "./models";

export const users: IUser[] = [
  {
    _id: new mongoose.Types.ObjectId("64b9196ccca2cace44cbfe9a"),
    name: "Alice",
    username: "alice",
    email: "alice@demo.demo",
  },
  {
    _id: new mongoose.Types.ObjectId("64b91951af68d30da68454d4"),
    name: "John",
    username: "john",
    email: "john@demo.demo",
  },
  {
    _id: new mongoose.Types.ObjectId("64b919725c076433d87051f3"),
    name: "Sarah",
    username: "sarah",
    email: "sarah@demo.demo",
  },
  {
    _id: new mongoose.Types.ObjectId("64b9197665877e48ecc1da21"),
    name: "Geri",
    username: "geri",
    email: "geri@demo.demo",
  },
];

export async function seedData() {
  await User.collection.deleteMany({}).then(() => {
    User.collection.insertMany(users);
  });
}
