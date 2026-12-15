import Image from "next/image";
import Link from "next/link";
import { Work } from "@/types/work";

export function WorkCard({ img }: { img: Work }) {
  return (
    <div>
      <div className="relative w-full aspect-square rounded overflow-hidden shadow group">
        <div className="absolute inset-0 transition-transform duration-500 lg:group-hover:scale-[1.02]">
          <Image src={img.src} alt={img.title} fill className="object-cover" />
        </div>

        <div className="absolute inset-0 hidden lg:block bg-[var(--background-darker)] opacity-0 transition-opacity duration-500 group-hover:opacity-40" />

        <div className="absolute inset-0 hidden lg:flex text-xl items-center justify-center text-shadow-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          {img.title}
        </div>
      </div>
      <div className="mt-2 text-center lg:hidden">{img.title}</div>
    </div>
  );
}

export function WorkList({ works }: { works: Work[] }) {
  return (
    <>
      <div className="reveal mb-4 lg:hidden">
        <p>※ 画像をタップすると詳細をご覧になれます。</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-4">
        {works.map((img, i) => (
          <div key={i} className="reveal-up">
            <Link href={`/3d/${img.slug}`}>
              <WorkCard img={img} />
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
