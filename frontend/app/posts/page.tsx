import type { Metadata } from "next";
import PostsPage from "@/components/PostsPage";

export const metadata: Metadata = {
  title: "Posts | Dashboard Event SaaS",
  description: "Jelajahi postingan komunitas vendor acara.",
};

export default function PostsRoute() {
  return <PostsPage />;
}