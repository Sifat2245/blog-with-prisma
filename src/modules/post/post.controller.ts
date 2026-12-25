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

export const PostController = {
  createPost,
};
