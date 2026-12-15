import Image from "next/image";
import { HeaderProps } from "@/types/header";

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <section className="relative h-[30vh] mb-8">
      <Image
        src="/full.webp"
        alt="Hero Background"
        fill
        priority
        fetchPriority="high"
        quality={60}
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 z-10" />
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center w-full">
        <div className="header-fade-in">
          <h1 className="text-3xl sm:text-3xl lg:text-4xl font-bold mb-6 drop-shadow-xl/50">
            {title}
          </h1>
          {subtitle && <p className="mb-6 drop-shadow-xl/50">{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}
