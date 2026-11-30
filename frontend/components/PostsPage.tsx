"use client";

import { useState } from "react";
import {
  ChevronDown,
  CircleUserRound,
  MessageCircle,
  MoreHorizontal,
  PanelsTopLeft,
  Share2,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import TopHeader from "@/components/TopHeader";
import { Button } from "@/components/ui/button";

const filters = [
  "All",
  "Nearby",
  "Yours",
  "Promo & Voucher",
  "Rating 4-5",
  "Rating 1-3",
  "WO / EO",
  "Pembuat Undangan",
  "Catering",
  "Dekorasi",
  "Kameramen",
];

const people = [
  { name: "Aruna WO", detail: "WO / EO" },
  { name: "Catak jaya", detail: "Percetakan" },
  { name: "Mawar Dekor", detail: "Dekorasi" },
];

const posts = [
  {
    id: "narakarsa-promo",
    author: "Narakarsa Invitation & Wedding Organization",
    age: "13 days ago",
    category: "Promo & Voucher",
    text: "Kalian ingin beli undangan tapi takut budget kemahalan? Tenang aja! Kami punya banyak promo untuk kalian... 😊",
    likes: 1600,
    comments: 18,
    following: true,
    nearby: true,
    rating: 5,
  },
  {
    id: "aruna-wo",
    author: "Aruna WO",
    age: "2 days ago",
    category: "WO / EO",
    text: "Sedang menyiapkan acara intimate? Tim kami siap bantu dari perencanaan sampai hari bahagia.",
    likes: 842,
    comments: 12,
    following: true,
    nearby: true,
    rating: 5,
  },
  {
    id: "mawar-dekor",
    author: "Mawar Dekor",
    age: "Yesterday",
    category: "Dekorasi",
    text: "Inspirasi dekorasi dengan warna lembut untuk momen spesial bersama keluarga.",
    likes: 426,
    comments: 7,
    following: false,
    nearby: false,
    rating: 4,
  },
];

const lastSeenPosts = [
  { author: "@sukaayamyogeng", age: "13 days ago", text: "Aku suka banget sama hasilnya bakal langganan sih kalau ada acara lagi..." },
  { author: "@sukaayamyogeng", age: "13 days ago", text: "Aku suka banget sama hasilnya bakal langganan sih kalau ada acara lagi..." },
  { author: "@sukaayamyogeng", age: "13 days ago", text: "Aku suka banget sama hasilnya bakal langganan sih kalau ada acara lagi..." },
];

function formatCount(count: number) {
  return count >= 1000 ? `${(count / 1000).toFixed(1)}k` : String(count);
}

export default function PostsPage() {
  const [activeFeed, setActiveFeed] = useState("For You");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [likedPosts, setLikedPosts] = useState<string[]>([]);

  const visiblePosts = posts.filter((post) => {
    if (activeFeed === "Following" && !post.following) return false;
    if (selectedFilter === "All") return true;
    if (selectedFilter === "Nearby") return post.nearby;
    if (selectedFilter === "Yours") return post.author === "User";
    if (selectedFilter === "Rating 4-5") return post.rating >= 4;
    if (selectedFilter === "Rating 1-3") return post.rating <= 3;
    return post.category === selectedFilter;
  });

  function toggleLike(postId: string) {
    setLikedPosts((current) => current.includes(postId)
      ? current.filter((id) => id !== postId)
      : [...current, postId]);
  }

  return (
    <main className="page-shell posts-page">
      <a className="skip-link" href="#posts-content">Lewati ke konten utama</a>
      <div className="top-area">
        <TopHeader />
      </div>

      <h1 className="sr-only">Posts</h1>
      <div className="posts-layout" id="posts-content">
        <aside className="posts-sidebar" aria-label="Filter dan komunitas">
          <section className="posts-side-section" aria-labelledby="filter-heading">
            <h2 id="filter-heading">Filter</h2>
            <div className="post-filter-list">
              {filters.map((filter) => (
                <Button
                  key={filter}
                  className="post-filter-chip"
                  variant={selectedFilter === filter ? "secondary" : "outline"}
                  size="sm"
                  type="button"
                  aria-pressed={selectedFilter === filter}
                  onClick={() => setSelectedFilter(filter)}
                >
                  {filter}
                </Button>
              ))}
            </div>
          </section>

          <PeopleSection title="Following" />
          <PeopleSection title="Followers" />
        </aside>

        <section className="posts-feed" aria-label="Feed postingan">
          <div className="posts-toolbar">
            <div className="posts-feed-tabs" aria-label="Pilih feed">
              {["For You", "Following"].map((feed) => (
                <Button
                  key={feed}
                  className={`posts-feed-tab ${activeFeed === feed ? "selected" : ""}`}
                  variant="ghost"
                  type="button"
                  aria-pressed={activeFeed === feed}
                  onClick={() => setActiveFeed(feed)}
                >
                  {feed}
                </Button>
              ))}
            </div>
            <Button className="feed-layout-button" variant="ghost" size="icon" type="button" aria-label="Tampilan feed">
              <PanelsTopLeft aria-hidden="true" />
              <ChevronDown aria-hidden="true" />
            </Button>
          </div>

          <div className="post-list" aria-live="polite">
            {visiblePosts.length > 0 ? visiblePosts.map((post) => {
              const isLiked = likedPosts.includes(post.id);

              return (
                <article className="post-card" key={post.id}>
                  <div className="post-author-row">
                    <CircleUserRound className="post-avatar-icon" aria-hidden="true" />
                    <div className="post-author-copy">
                      <strong>{post.author}</strong>
                      <span>{post.age}</span>
                    </div>
                    <Button className="post-more-button" variant="ghost" size="icon" type="button" aria-label={`Menu postingan ${post.author}`}>
                      <MoreHorizontal aria-hidden="true" />
                    </Button>
                  </div>
                  <p className="post-copy">{post.text}</p>
                  <div className="post-media" role="img" aria-label={`Pratinjau foto dari ${post.author}`} />
                  <div className="post-actions">
                    <Button className={`post-action-button ${isLiked ? "liked" : ""}`} variant="secondary" size="sm" type="button" aria-pressed={isLiked} onClick={() => toggleLike(post.id)}>
                      <ThumbsUp aria-hidden="true" /> {formatCount(post.likes + (isLiked ? 1 : 0))}
                    </Button>
                    <Button className="post-action-button" variant="secondary" size="sm" type="button" aria-label="Tidak suka">
                      <ThumbsDown aria-hidden="true" />
                    </Button>
                    <Button className="post-action-button" variant="secondary" size="sm" type="button">
                      <MessageCircle aria-hidden="true" /> {formatCount(post.comments)}
                    </Button>
                    <Button className="post-action-button" variant="secondary" size="sm" type="button">
                      <Share2 aria-hidden="true" /> Share
                    </Button>
                  </div>
                </article>
              );
            }) : (
              <div className="posts-empty-state">
                <h2>Belum ada postingan</h2>
                <p>Coba ubah pilihan feed atau filter untuk melihat postingan lainnya.</p>
                <Button variant="outline" type="button" onClick={() => { setSelectedFilter("All"); setActiveFeed("For You"); }}>
                  Tampilkan semua
                </Button>
              </div>
            )}
          </div>
        </section>

        <aside className="last-seen-posts" aria-labelledby="last-seen-heading">
          <h2 id="last-seen-heading">Last Seen Posts</h2>
          <div className="last-seen-list">
            {lastSeenPosts.map((post, index) => (
              <article className="last-seen-card" key={`${post.author}-${index}`}>
                <CircleUserRound aria-hidden="true" />
                <div className="last-seen-copy">
                  <strong>{post.author}</strong>
                  <span>{post.age}</span>
                  <p>{post.text}</p>
                  <span className="last-seen-metrics">
                    <ThumbsUp aria-hidden="true" /> 1.6k
                    <ThumbsDown aria-hidden="true" /> 5k
                    <MessageCircle aria-hidden="true" /> 18
                  </span>
                </div>
                <div className="last-seen-thumb" aria-hidden="true" />
              </article>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
}

function PeopleSection({ title }: { title: string }) {
  return (
    <section className="posts-side-section people-section" aria-labelledby={`${title.toLowerCase()}-heading`}>
      <h2 id={`${title.toLowerCase()}-heading`}>{title}</h2>
      <ul>
        {people.map((person) => (
          <li key={person.name}>
            <span className="person-avatar" aria-hidden="true" />
            <span className="person-copy"><strong>{person.name}</strong><span>{person.detail}</span></span>
          </li>
        ))}
      </ul>
      <Button className="see-full-button" variant="ghost" size="sm" type="button">... See Full</Button>
    </section>
  );
}