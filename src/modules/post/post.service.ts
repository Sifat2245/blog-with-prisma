import { Post } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createPost = async (data: Omit<Post, "id" | "createdAt">) => {

    const result = await prisma.post.create({
        data
    })

    return result

};

export const PostService = {
  createPost,
};
