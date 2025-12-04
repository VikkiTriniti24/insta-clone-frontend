import { useLoaderData } from 'react-router';

import { ReelGridItem } from '~/components/ReelGridItem';
import { api } from '~/services/api';
import { reelsSchema, type Reel } from '~/schemas/reel.schema';

export async function clientLoader() {
  try {
    const response = await api.get('/reels/grid');
    return reelsSchema.parse(response.data);
  } catch (error) {
    console.error('Failed to load reels:', error);
    return [];
  }
}

export default function ReelsGrid() {
  const reels = useLoaderData() as Reel[];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
      {reels.map((reel) => (
        <ReelGridItem key={reel.id} reel={reel} />
      ))}
    </div>
  );
}
