import { Router } from "express";
import {
  createComments,
  deleteComments,
  getOneComments,
} from "../controllers/comments.controller.js";

const commentRouter = Router();

commentRouter
  .post("/Comments", createComments)
  .delete("/Comments/:id", deleteComments)
  .get("/Comments/:id", getOneComments);

export default commentRouter;