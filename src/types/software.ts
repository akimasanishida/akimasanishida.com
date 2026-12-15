import type { LinkProps } from "@/types/link";

export interface SoftProps {
  title: string;
  image: {
    src: string;
    /** 画像の実寸（px） */
    width: number;
    height: number;
    alt: string;
  };
  /** 段落ごとの本文 */
  description: string[];
  links: LinkProps[];
}
