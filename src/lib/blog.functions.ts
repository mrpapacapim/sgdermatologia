import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { datePosts, fetchCategories, fetchPost, fetchPosts } from "./dex.server";

export const getBlogList = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ page: z.number().int().min(1), category: z.string().optional() }).parse(d))
  .handler(async ({ data }) => {
    const [list, categories] = await Promise.all([fetchPosts(data.page, data.category), fetchCategories()]);
    return { list: { ...list, posts: await datePosts(list.posts) }, categories };
  });

export const getBlogPost = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ slug: z.string().min(1) }).parse(d))
  .handler(async ({ data }) => {
    const post = await fetchPost(data.slug);
    return post ? (await datePosts([post]))[0]! : null;
  });
