"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play } from "@phosphor-icons/react";

/*
  An inline YouTube player behind a click-to-load facade, the in-page sibling
  of `VideoLightbox`. Same promise as the home page's stories: the poster is
  self-hosted, nothing is requested from YouTube until the visitor presses
  play, and `youtube-nocookie` is used even then.

  The play button is a leaf disc rather than a bare white icon because posters
  can be light or dark under it. Pressing it removes the button, so focus moves
  to the player that replaces it instead of falling back to the page.
*/
export default function YouTubeEmbed({
  videoId,
  title,
  poster,
  playLabel,
  sizes,
}: {
  videoId: string;
  title: string;
  poster: string;
  playLabel: string;
  sizes: string;
}) {
  const [playing, setPlaying] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (playing) frameRef.current?.focus();
  }, [playing]);

  const params = new URLSearchParams({ autoplay: "1", rel: "0", playsinline: "1" });

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-navy">
      {playing ? (
        <iframe
          ref={frameRef}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?${params}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`${playLabel}: ${title}`}
          className="group/play absolute inset-0 h-full w-full cursor-pointer"
        >
          <Image src={poster} alt="" fill sizes={sizes} className="object-cover" />
          <span className="absolute inset-0 bg-navy/0 transition motion-quick group-hover/play:bg-navy/10" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-leaf text-white shadow-[0_12px_32px_-8px_rgba(16,31,56,0.55)] ring-4 ring-white/70 transition motion-quick group-hover/play:scale-110 group-hover/play:bg-forest sm:h-20 sm:w-20">
              <Play weight="fill" className="ml-1 h-7 w-7 sm:h-8 sm:w-8" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
