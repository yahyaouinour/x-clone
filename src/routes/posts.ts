import { Application } from "express";
import {
  createPostController,
  listPostsController,
} from "../controllers/posts";
import { validation } from "../middleware/validate";
import { z } from "zod";

export function configurePosts(app: Application) {
  app.post("/posts", [
    validation(
      z.object({
        body: z.object({
          postedBy: z.string(),
          images: z.array(z.string().url()),
          description: z.string(),
        }),
      })
    ),
    createPostController,
  ]);
  app.get("/posts", listPostsController);
}
