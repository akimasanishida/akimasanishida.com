import type { ImageMetadata } from "astro";

export interface Work {
  slug: string;
  src: ImageMetadata;
  title: string;
  date: string;
  description: string;
}
