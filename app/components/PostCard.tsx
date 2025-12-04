import type { Post } from '~/schemas/post.schema';

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="mx-auto mb-6 w-full max-w-lg overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <header className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-400 p-[2px]">
            <div className="h-full w-full rounded-full bg-white p-0.5">
              <div className="h-full w-full rounded-full bg-gray-200" />
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">webeet_user</p>
            <p className="text-xs text-gray-500">2h ago</p>
          </div>
        </div>
        <button type="button" aria-label="Post options" className="text-xl text-gray-400 transition hover:text-gray-600">
          ⋮
        </button>
      </header>
      <img
        src={post.img_url}
        alt={post.caption || 'Instagram post'}
        className="h-auto w-full max-h-[500px] min-h-[300px] object-cover"
      />
      <div className="space-y-3 px-4 py-3">
        <div className="flex items-center gap-4 text-2xl">
          <button type="button" aria-label="Like post" className="transition hover:scale-110">
            ❤️
          </button>
          <button type="button" aria-label="Comment on post" className="transition hover:scale-110">
            💬
          </button>
          <button type="button" aria-label="Share post" className="transition hover:scale-110">
            ✈️
          </button>
        </div>
        <p className="text-sm font-semibold text-gray-800">128 likes</p>
        <p className="text-sm text-gray-900">
          <span className="mr-2 font-semibold">webeet_user</span>
          {post.caption ?? ''}
        </p>
      </div>
    </article>
  );
}
