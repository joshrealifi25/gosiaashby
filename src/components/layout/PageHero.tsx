import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Inner-page header: copy on the cream page with the photo set to the side
 * in a framed panel (the template used full-bleed dark photo heroes).
 */
export function PageHero({
  image,
  alt,
  children,
}: {
  image: string;
  alt: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-rf-page pt-36 md:pt-44 pb-16 md:pb-24 px-6 md:px-12 lg:px-20 xl:px-32">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7">{children}</div>
        <div className="lg:col-span-5">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -top-4 -right-4 bottom-4 left-4 border border-rf-ochre"
            />
            <div className="relative aspect-[4/3] lg:aspect-[4/5] overflow-hidden">
              <Image
                src={image}
                alt={alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
