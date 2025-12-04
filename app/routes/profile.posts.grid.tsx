import { useLoaderData } from 'react-router';

import { PostCard } from '~/components/PostCard';
import { api } from '~/services/api';
import { postsSchema, type Post } from '~/schemas/post.schema';

export async function clientLoader() {
  try {
    const response = await api.get('/posts');
    return postsSchema.parse(response.data);
  } catch (error) {
    console.error('Failed to load posts:', error);
    throw new Response('Could not load posts.', { status: 500 });
  }
}

export default function PostsGrid() {
  const posts = useLoaderData() as Post[];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
