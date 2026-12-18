import type { ReactNode } from "react";

/** Full-width photo with a dark overlay and white text on the right, as at the top of the design's inner pages. */
export default function PageHero({ title, image, position = "center", children, action, className = "mt-12" }: {
  title: string; image: string; children?: ReactNode; action?: ReactNode; className?: string;
  /** CSS object-position: which part of the photo stays in view when it is cropped */
  position?: string;
}) {
  return (
    <section className={`relative isolate overflow-hidden text-white ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" className="absolute inset-0 -z-10 size-full object-cover" style={{ objectPosition: position }} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-l from-black/70 via-black/55 to-black/35" aria-hidden="true" />
      <div className="mx-auto flex min-h-[32rem] max-w-[80rem] flex-col justify-center px-6 py-20 md:min-h-[40rem]">
        <h1 className="text-5xl font-bold leading-tight">{title}</h1>
        {children && <div className="mt-6 max-w-[56rem] text-2xl font-bold leading-[2.2] md:text-[1.75rem]">{children}</div>}
        {action && <div className="mt-6 flex justify-start">{action}</div>}
      </div>
    </section>
  );
}
