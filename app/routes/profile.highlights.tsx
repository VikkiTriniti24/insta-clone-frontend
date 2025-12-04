import { Outlet, useLoaderData } from 'react-router';

import { HighlightBubble } from '~/components/HighlightBubble';
import { api } from '~/services/api';
import { highlightsSchema, type Highlight } from '~/schemas/highlight.schema';

const fetchHighlights = async () => {
  try {
    const response = await api.get('/highlights');
    return highlightsSchema.parse(response.data);
  } catch (error) {
    console.error('Failed to load highlights:', error);
    throw new Response('Could not load highlights.', { status: 500 });
  }
};

export async function clientLoader() {
  try {
    return await fetchHighlights();
  } catch (error) {
    console.error('Failed to load highlights:', error);
    return [];
  }
}

export default function ProfileHighlightsLayout() {
  const highlights = useLoaderData() as Highlight[];

  return (
    <section className="space-y-6">
      <div className="flex gap-4 overflow-x-auto py-2">
        {highlights.map((highlight) => (
          <HighlightBubble key={highlight.id} highlight={highlight} />
        ))}
      </div>
      <Outlet />
    </section>
  );
}
