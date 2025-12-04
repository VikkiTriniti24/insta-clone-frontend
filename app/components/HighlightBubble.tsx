import { Link } from 'react-router';

import type { Highlight } from '~/schemas/highlight.schema';

type HighlightBubbleProps = {
  highlight: Highlight;
};

export function HighlightBubble({ highlight }: HighlightBubbleProps) {
  return (
    <Link
      to={`/profile/highlights/${highlight.id}`}
      className="flex flex-col items-center gap-2 text-center"
    >
      <div className="w-20 h-20 rounded-full border-2 border-pink-500 p-0.5">
        <img
          src={highlight.cover_img_url}
          alt={highlight.title}
          className="w-full h-full object-cover rounded-full"
        />
      </div>
      <span className="text-sm font-medium text-gray-800 truncate w-20">{highlight.title}</span>
    </Link>
  );
}
