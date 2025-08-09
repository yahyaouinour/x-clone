import { Request, Response } from "express";
import { createPostService, listPostsService } from "../services/posts";

export const createPostController = async (req: Request, res: Response) => {
  const createdPost = await createPostService(req.body);

  res.status(201).json({
    success: true,
    message: "post created successfully",
    payload: { post: createdPost },
  });
};

export const listPostsController = async (req: Request, res: Response) => {
  console.log("controller")
  const posts = await listPostsService();
  res.status(200).json({
    success: true,
    message: "Posts fetched successfully",
    payload: { posts },
  });
};
