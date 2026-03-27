import { Router } from "express";
import userRouter from "./users.router.js";
import postRouter from "./posts.router.js";
import comentRouter from "./coments.router.js";
import likeRouter from "./likes.router.js";

const apiRouter = Router();

apiRouter.use(userRouter,postRouter,comentRouter,likeRouter);

export default apiRouter;
