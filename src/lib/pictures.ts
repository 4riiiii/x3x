import type { StaticImageData } from "next/image";
import cry from "@/assets/cry.webp";
import dinner from "@/assets/dinner.webp";
import horror from "@/assets/horror.webp";
import laugh from "@/assets/laugh.webp";
import sapphic from "@/assets/sapphic.webp";
import sleep from "@/assets/sleep.webp";
import type { ListSlug } from "./lists";

/** The photo that stands for each list, where there is one. */
export const PICTURES: Partial<Record<ListSlug, StaticImageData>> = { "dinners-ready": dinner, "cant-sleep": sleep, "need-a-cry": cry, "freak-me-out": horror, "make-me-laugh": laugh, sapphic };
