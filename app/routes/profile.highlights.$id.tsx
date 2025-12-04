import { useLoaderData, type LoaderFunctionArgs } from 'react-router';

import { HighlightStory } from '~/components/HighlightStory';
import { api } from '~/services/api';
import { highlightSchema, type Highlight } from '~/schemas/highlight.schema';

const fetchHighlight = async ({ params }: LoaderFunctionArgs) => {
  const highlightId = params.id;

  if (!highlightId) {
    throw new Response('Highlight id is required', { status: 400 });
  }

  try {
    const response = await api.get(`/highlights/${highlightId}`);
    return highlightSchema.parse(response.data);
  } catch (error) {
    console.error(error);
    throw new Response('Highlight not found', { status: 404 });
  }
};

export async function clientLoader(args: LoaderFunctionArgs) {
  try {
    return await fetchHighlight(args);
  } catch (error) {
    console.error('Failed to load highlight:', error);
    return null;
  }
}

export default function HighlightDetail() {
  const highlight = useLoaderData() as Highlight | null;

  if (!highlight) {
    return <p className="text-center text-gray-500">Highlight not found</p>;
  }

  const stories = highlight.stories ?? [];

  if (stories.length === 0) {
    return <p className="text-center text-gray-500">No stories yet</p>;
  }

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">{highlight.title}</h1>
      {stories.map((story) => (
        <HighlightStory key={story.id} highlight={highlight} story={story} />
      ))}
    </section>
  );
}
