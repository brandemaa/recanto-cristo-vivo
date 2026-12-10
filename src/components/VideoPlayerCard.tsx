"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

interface VideoPlayerCardProps {
  src: string;
  poster: string;
  title: string;
  caption?: string;
}

export function VideoPlayerCard({
  src,
  poster,
  title,
  caption,
}: VideoPlayerCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || hasStarted) return;

    if (Object.hasOwn(HTMLMediaElement.prototype, "loading")) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (!video.poster && poster) {
            video.poster = poster;
          }
          obs.unobserve(video);
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [hasStarted, poster]);

  const handleStart = () => {
    setHasStarted(true);
    const video = videoRef.current;
    if (!video) return;
    if (!video.poster && poster) {
      video.poster = poster;
    }
    video.play().catch(() => {});
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-brand-blue/10 bg-brand-blue shadow-warm-lg">
      <div className="relative aspect-video w-full bg-brand-blue-dark">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          width={1280}
          height={720}
          controls={hasStarted}
          preload="none"
          playsInline
          aria-label={title}
          className="h-full w-full object-cover"
          onPlay={() => setHasStarted(true)}
          {...({ loading: "lazy" } as Record<string, string>)}
        />

        {!hasStarted && (
          <button
            type="button"
            onClick={handleStart}
            aria-label={`Reproduzir vídeo: ${title}`}
            className="group absolute inset-0 flex flex-col items-center justify-center bg-brand-blue/50 p-6 text-center text-white transition hover:bg-brand-blue/40"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-coral-cta text-white shadow-warm-lg transition-transform duration-200 motion-safe:group-hover:scale-110 sm:h-20 sm:w-20">
              <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
            </span>
            <span className="mt-4 font-display text-lg font-extrabold drop-shadow sm:text-xl">
              {title}
            </span>
            {caption && (
              <span className="mt-1 max-w-md text-xs text-brand-cream/95 sm:text-sm">
                {caption}
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
