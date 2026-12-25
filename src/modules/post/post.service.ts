import { Post } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createPost = async (data: Omit<Post, "id" | "createdAt">) => {

    const result = await prisma.post.create({
        data
    })

    return result

};

const getAllPost = async () => {
  return prisma.post.findMany();
};

export const PostService = {
  createPost,
  getAllPost,
};
