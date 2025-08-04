import express from "express";
import { User } from "./models";
const app = express();

app.use(express.json());

app.get("/", async (req, res) => {
  return res.send("hello");
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  return res.json({ users });
});

export { app };
