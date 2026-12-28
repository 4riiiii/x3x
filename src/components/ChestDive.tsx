import Image from "next/image";
import torso from "@/assets/torso.webp";

/**
 * Plays by itself when the page opens: a torn torso, then a slow fall into the hole in its chest.
 * The hole is see-through, so what you fall into is the page itself. CSS only.
 * With reduced motion it is a still picture at the top of the page.
 */
export function ChestDive() {
  return (
    <div className="dive">
      <div className="dive-body">
        <Image src={torso} alt="A torso pulling its own chest open onto a wall of eyes" preload sizes="(min-width: 640px) 1120px, 200vw" className="h-auto w-full" />
      </div>
    </div>
  );
}
