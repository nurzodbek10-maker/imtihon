import { Router } from "express";
import {
  createLikes,
  deleteLikes,
} from "../controllers/likes.controller.js";

const likesRouter = Router();

likesRouter
  .post("/likes", createLikes)
  .delete("/likes/:id", deleteLikes);

export default likesRouter;