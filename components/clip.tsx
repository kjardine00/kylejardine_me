import { EmptySlot } from "@/components/empty-slot";

export function Clip({
  media,
  poster,
  alt,
  emptyLabel,
}: {
  media: string;
  poster: string;
  alt: string;
  emptyLabel: string;
}) {
  if (!media) {
    return <EmptySlot label={emptyLabel} />;
  }

  return (
    <div className="overflow-hidden rounded-xl border border-base-300 bg-base-200">
      {poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt={alt} className="clip-still h-auto w-full" />
      ) : (
        <div className="clip-still">
          <EmptySlot label="poster" />
        </div>
      )}
      <video
        className="clip-motion h-auto w-full"
        autoPlay
        muted
        loop
        playsInline
        poster={poster || undefined}
        aria-label={alt || undefined}
      >
        <source src={media} type="video/mp4" />
      </video>
    </div>
  );
}
