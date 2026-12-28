import Image from "next/image";
import apple from "@/assets/apple.webp";
import huggers from "@/assets/huggers.webp";
import sky from "@/assets/sky.webp";
import torso from "@/assets/torso.webp";

/** A torn chest, one eye and an apple core have see-through holes to fall into; the sky just drifts closer and fades. */
const PICTURES = {
  chest: { src: torso, alt: "A torso pulling its own chest open onto a wall of eyes", sizes: "(min-width: 640px) 1120px, 200vw" },
  eye: { src: huggers, alt: "Three wide-eyed drawn figures hugging", sizes: "(min-width: 640px) 1280px, 200vw" },
  core: { src: apple, alt: "A halved apple going brown, with the words: i'm afraid i am rotten", sizes: "(min-width: 640px) 1280px, 200vw" },
  sky: { src: sky, alt: "An engraved sun and crescent moon with faces, among silver stars", sizes: "(min-width: 640px) 600px, 100vw" },
};

/**
 * Plays by itself when the page opens: a picture, then a slow fall into its see-through hole,
 * so what you fall into is the page itself. CSS only.
 * With reduced motion it is a still picture at the top of the page.
 */
export function Dive({ into }: { into: keyof typeof PICTURES }) {
  const { src, alt, sizes } = PICTURES[into];
  return (
    <div className={`dive dive-${into}`}>
      <div className="dive-body">
        <Image src={src} alt={alt} preload sizes={sizes} className="h-auto w-full" />
      </div>
    </div>
  );
}
