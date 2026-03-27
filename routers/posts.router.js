import { Router } from "express";
import {
  createPosts,
  delatePosts,
  getAllPosts,
  updatePosts,
} from "../controllers/posts.controller.js";

const postsRouter = Router();

postsRouter
  .get("/posts", getAllPosts)
  .post("/posts", createPosts)
  .put("/posts/:id", updatePosts)
  .delete("/posts/:id", delatePosts);

export default postsRouter;