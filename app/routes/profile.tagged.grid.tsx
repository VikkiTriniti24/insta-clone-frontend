import { useLoaderData } from 'react-router';

import { PostCard } from '~/components/PostCard';
import { api } from '~/services/api';
import type { Post } from '~/schemas/post.schema';
import { taggedPostsSchema, type TaggedPost } from '~/schemas/tagged.schema';

export async function loader() {
  try {
    const response = await fetch('http://localhost:3000/tagged/grid');

    if (!response.ok) {
      throw new Response('Failed to load tagged posts.', { status: response.status });
    }

    const data = await response.json();
    return taggedPostsSchema.parse(data);
  } catch (error) {
    console.error('Failed to load tagged posts:', error);
    throw new Response('Could not load tagged posts.', { status: 500 });
  }
}

export async function clientLoader() {
  try {
    const response = await api.get('/tagged/grid');
    return taggedPostsSchema.parse(response.data);
  } catch (error) {
    console.error('Failed to load tagged posts:', error);
    throw new Response('Could not load tagged posts.', { status: 500 });
  }
}

const formatTaggedBy = (taggedPost: TaggedPost) => {
  const { tagged_by } = taggedPost;
  const display = tagged_by.display_name ?? tagged_by.username;
  return `${display} tagged you`;
};

export default function TaggedGrid() {
  const taggedPosts = useLoaderData() as TaggedPost[];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {taggedPosts.map((taggedPost) => {
        const post = {
          id: taggedPost.id,
          img_url: taggedPost.img_url,
          caption: taggedPost.caption,
          created_at: taggedPost.created_at,
        } satisfies Post;

        return (
          <div key={taggedPost.id} className="flex flex-col gap-2">
            <PostCard post={post} />
            <p className="text-sm text-gray-500">{formatTaggedBy(taggedPost)}</p>
          </div>
        );
      })}
    </div>
  );
}
