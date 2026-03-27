import { Router } from "express";
import {
  createUser,
  getOneUsers,
  getAllUsers,

} from "../controllers/users.controller.js";

const userRouter = Router();

userRouter
  .get("/users", getAllUsers)
  .post("/users", createUser)
  .get("/users/:id", getOneUsers);
   
export default userRouter;