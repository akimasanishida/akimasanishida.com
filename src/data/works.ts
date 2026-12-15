import type { Work } from "@/types/work";
import christmas from "@/assets/works/20251223_christmas.jpg";
import theWayHome from "@/assets/works/20251013_the_way_home.jpg";
import tourou from "@/assets/works/20250107_tourou.jpg";
import shrine from "@/assets/works/20240822_shrine_close.jpg";
import desk from "@/assets/works/20240503_desk.jpg";
import chair from "@/assets/works/20240503_chair.jpg";

export const works: Work[] = [
  {
    slug: "christmas2025",
    src: christmas,
    title: "クリスマス",
    date: "2025年冬",
    description:
      "楽しいクリスマスディナーの前の洋室です。使用アセット：Botaniq、絵画などに画像生成AIの Nano Banana を使用。",
  },
  {
    slug: "the_way_home",
    src: theWayHome,
    title: "帰り道",
    date: "2025年秋",
    description:
      "私にとって思い出深い、ある帰り道です。使用アセット：Botaniq。",
  },
  {
    slug: "tourou",
    src: tourou,
    title: "春日灯籠",
    date: "2025年初頭",
    description: "一般的な灯籠「春日灯籠」です。",
  },
  {
    slug: "shrine",
    src: shrine,
    title: "神社",
    date: "2024年後半",
    description:
      "地元の神社をベースに神社を製作しました。本殿周囲の雰囲気づくりが悩みどころです。",
  },
  {
    slug: "desk",
    src: desk,
    title: "勉強机",
    date: "2024年夏",
    description: "スタンドライトも添えて。オフィスチェアとセットです。",
  },
  {
    slug: "chair",
    src: chair,
    title: "オフィスチェア",
    date: "2024年夏",
    description: "Blender で曲線的なものを作る練習をしたく製作しました。",
  },
];
