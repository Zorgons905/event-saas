import { Image as ImageIcon, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const posts = [
  { name: "Wedding Inspiration", detail: "Dekorasi dan dokumentasi acara" },
  { name: "Latest Moments", detail: "Cerita terbaru dari pelanggan" },
];

export default function ReviewPosts() {
  return (
    <section className="section-block review-section" id="posts" aria-labelledby="review-posts-heading">
      <div className="section-heading"><h2 id="review-posts-heading">Reviewer&apos;s Posts</h2><Button variant="ghost" size="icon" type="button" aria-label="Lihat lainnya"><MoreHorizontal size={19} aria-hidden="true" /></Button></div>
      <div className="review-list">
        {posts.map((post) => (
          <article className="review-card" key={post.name}>
            <div className="review-thumb" aria-hidden="true"><ImageIcon size={22} /></div>
            <div className="review-copy"><strong>{post.name}</strong><span>{post.detail}</span></div>
            <MoreHorizontal size={17} aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
}