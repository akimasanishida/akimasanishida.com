import type { ImageMetadata } from "astro";
import type { LinkProps } from "@/types/link";

export interface SoftProps {
  title: string;
  image: {
    src: ImageMetadata;
    alt: string;
  };
  /** 段落ごとの本文 */
  description: string[];
  links: LinkProps[];
}
