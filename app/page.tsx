import { PostCard } from "@/components/cards/PostCard";
import PostCardClientList from "@/components/cards/PostCardClientList";
import PostCardList from "@/components/cards/PostCardServerList";
import Image from "next/image";
import { loadPost } from "./lib/data/fetchPost";
import PostCardServerList from "@/components/cards/PostCardServerList";

export default function Home() {
  return (
    <main className="space-y-8 p-10">
      <p className="font-bold text-3xl text-center">Post Card Server List</p>
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <PostCardServerList />
      </section>

      <p className="font-bold text-3xl text-center">Post Card Client List</p>
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <PostCardClientList loadPost={loadPost()} />
      </section>
    </main>
  );
}
