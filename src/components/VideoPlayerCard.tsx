"use client";

import { useRef, useState } from "react";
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

  const handleStart = () => {
    setHasStarted(true);
    setTimeout(() => {
      videoRef.current?.play().catch(() => {});
    }, 50);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-brand-blue/10 bg-brand-blue shadow-warm-lg">
      <div className="relative aspect-video w-full bg-brand-blue-dark">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls={hasStarted}
          preload="none"
          playsInline
          aria-label={title}
          className="h-full w-full object-cover"
          onPlay={() => setHasStarted(true)}
        />

        {!hasStarted && (
          <button
            type="button"
            onClick={handleStart}
            aria-label={`Reproduzir vídeo: ${title}`}
            className="group absolute inset-0 flex flex-col items-center justify-center bg-brand-blue/45 p-6 text-center text-white transition hover:bg-brand-blue/35"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-coral text-white shadow-warm-lg transition-transform duration-200 group-hover:scale-110 sm:h-20 sm:w-20">
              <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
            </span>
            <span className="mt-4 font-display text-lg font-extrabold drop-shadow sm:text-xl">
              {title}
            </span>
            {caption && (
              <span className="mt-1 max-w-md text-xs text-brand-cream/90 sm:text-sm">
                {caption}
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
