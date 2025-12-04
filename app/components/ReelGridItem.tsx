import type { Reel } from '~/schemas/reel.schema';

export function ReelGridItem({ reel }: { reel: Reel }) {
  return (
    <div className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
      <img
        src={reel.thumbnail_url}
        alt={reel.caption || 'Reel thumbnail'}
        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/10 opacity-0 transition group-hover:opacity-100" />
      <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
        <span>▶️</span>
        <span>{reel.views}</span>
      </div>
      <p className="absolute left-3 right-3 top-3 overflow-hidden text-ellipsis whitespace-nowrap text-sm font-semibold text-white drop-shadow-md">
        {reel.caption}
      </p>
    </div>
  );
}
