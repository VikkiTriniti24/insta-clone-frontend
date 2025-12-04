import type { Highlight, HighlightStory } from '~/schemas/highlight.schema';

type HighlightStoryProps = {
  highlight: Highlight;
  story: HighlightStory;
};

export function HighlightStory({ highlight, story }: HighlightStoryProps) {
  const isVideo = story.media_type === 'video';

  return (
    <div className="relative w-full max-w-md mx-auto h-[70vh] bg-black rounded-xl overflow-hidden text-white">
      {isVideo ? (
        <video
          src={story.media_url}
          controls
          autoPlay
          muted
          loop
          className="w-full h-full object-cover"
        />
      ) : (
        <img src={story.media_url} alt={highlight.title} className="w-full h-full object-cover" />
      )}
      <div className="absolute top-4 left-4 right-4 flex items-center gap-3">
        <img
          src={highlight.cover_img_url}
          alt={highlight.title}
          className="w-10 h-10 rounded-full border-2 border-pink-500 object-cover"
        />
        <div>
          <p className="font-semibold">{highlight.title}</p>
          <p className="text-xs text-gray-200">{new Date(story.posted_at).toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}
