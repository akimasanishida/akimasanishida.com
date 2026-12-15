import type { SoftProps } from "@/types/software";
import almaqso from "@/assets/software/almaqso.png";
import homepage from "@/assets/software/akimasanishida.com.jpg";

export const software: SoftProps[] = [
  {
    title: "ALMAQSO",
    image: {
      src: almaqso,
      alt: "ALMAQSOのカバー画像",
    },
    description: [
      "大学院生時代に、修士研究の傍ら開発したPythonパッケージです。 12,000もの視力を持つALMA望遠鏡では、日々たくさんの観測が行われ、一定期間を過ぎたデータはインターネットに公開されています。 それらの大量のデータを活用する研究プロジェクトから依頼を受け、開発を行いました。",
      "元々は卒業した方が開発していたスクリプト群でしたが、設計ベースでの見直しやバグ修正、機能追加により、他のプロジェクトでも有用な汎用的なパッケージとなりました。",
    ],
    links: [
      {
        href: "https://github.com/akimasanishida/almaqso",
        title: "GitHub",
      },
    ],
  },
  {
    title: "ホームページ",
    image: {
      src: homepage,
      alt: "ホームページのカバー画像",
    },
    description: ["このウェブサイトです。Astro を用いて開発しています。"],
    links: [
      {
        href: "https://github.com/akimasanishida/akimasanishida.com",
        title: "GitHub",
      },
      {
        href: "https://akimasanishida.com",
        title: "トップページ",
      },
    ],
  },
];
