import { Request, Response } from "express";
import { PostService } from "./post.service";

const createPost = async (req: Request, res: Response) => {
  try {
    const result = await PostService.createPost(req.body);
    res.status(201).send(result);
  } catch (err) {
    res.status(400).json({
      message: "post creation failed",
      details: err,
    });
  }
};

const getAllPost = async (_req: Request, res: Response) => {
  try {
    const result = await PostService.getAllPost();
    res.status(200).json(result);
  } catch {
    res.status(500).json({ message: "failed to get posts" });
  }
};

export const PostController = {
  createPost,
  getAllPost,
};
