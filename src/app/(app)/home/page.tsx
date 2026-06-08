import { PostComposer } from "@/components/home/post-composer";
import { FeedPostCard } from "@/components/home/feed-post";
import { QuickWidgets } from "@/components/home/quick-widgets";
import { FEED_POSTS } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 max-w-[1280px] mx-auto">
      {/* CENTER — Feed */}
      <section className="space-y-4 min-w-0">
        <PostComposer />
        {FEED_POSTS.map((post) => (
          <FeedPostCard key={post.id} post={post} />
        ))}
      </section>

      {/* RIGHT — Quick widgets */}
      <aside className="hidden lg:block">
        <QuickWidgets />
      </aside>
    </div>
  );
}
