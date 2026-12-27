import Image, { type StaticImageData } from "next/image";
import bow from "@/assets/polaroids/bow.webp";
import heart from "@/assets/polaroids/heart.webp";
import star from "@/assets/polaroids/star.webp";
import type { Video } from "@/lib/video";

// Each frame is a photo of a polaroid; "window" is where its black picture area sits.
const FRAMES: Record<"star" | "heart" | "bow", { src: StaticImageData; window: string }> = {
  star: { src: star, window: "left-[5.8%] right-[7%] top-[5.4%] h-[74%]" },
  heart: { src: heart, window: "left-[6.2%] right-[6.4%] top-[5.4%] h-[74%]" },
  bow: { src: bow, window: "left-[6.1%] right-[6.5%] top-[5.3%] h-[74%]" },
};

export type Frame = keyof typeof FRAMES;

/** The video plays inside the picture area. Nothing is ever laid over it (YouTube's player rules). */
export function Polaroid({ frame, video, title }: { frame: Frame; video: Video | null; title: string }) {
  const { src, window } = FRAMES[frame];
  return (
    <div className="relative shadow-[4px_14px_24px_-6px_rgb(0_0_0/0.6)]">
      <Image src={src} alt="" sizes="272px" className="block h-auto w-full" />
      <div className={`absolute ${window} ${video ? "has-video" : ""}`}>
        {video?.type === "youtube" && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}`}
            title={title}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="size-full border-0"
          />
        )}
        {video?.type === "file" && <video src={video.src} aria-label={title} controls playsInline preload="metadata" className="size-full bg-black object-contain" />}
      </div>
    </div>
  );
}
