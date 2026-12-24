import Image from "next/image";
import { cn } from "@/lib/cn";
import type { HeroPhoto } from "@/lib/types";

export const HeroPortrait = ({ photo, className }: { photo: HeroPhoto; className?: string }) =>
  photo.src ? (
    <div className={cn("hero-shot overflow-hidden", className)}>
      <picture>
        <source media="(max-width: 639px)" srcSet="/photos/piyush-studio-phone.webp" />
        <source media="(max-width: 1023px)" srcSet="/photos/piyush-studio-tablet.webp" />
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          unoptimized
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[50%_20%]"
        />
      </picture>
    </div>
  ) : null;
