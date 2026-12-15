import Image from "next/image";
import { Work } from "@/types/work";

export function ImageDiv({work}: { work: Work }) {
  return (
    <div className="reveal-zoom lg:w-1/2 lg:pr-4 mb-8 lg:mb-0">
      <Image
        src={work.src}
        alt={work.title}
        width={800}
        height={800}
        className="w-full h-auto rounded"
      />
    </div>
  );
}

export function DescriptionDiv({work}: { work: Work }) {
  return (
    <div className="reveal-up lg:w-1/2 lg:pl-4">
      <h2 className="text-2xl font-bold mb-4">{work.title}</h2>
      <p>制作時期：{work.date}</p>
      <p>{work.description}</p>
    </div>
  );
}
