import Image from "next/image";

interface HeroSectionProps {
  tagline: string;
  title: string;
  description: string;
  image?: string;
  /** زرار تحت الوصف */
  action?: React.ReactNode;
}

/** رأس الصفحات الداخلية. شريط البحث بيطلع فوق حافته السفلية. */
export function HeroSection({
  tagline,
  title,
  description,
  image = "/image/car_2.webp",
  action,
}: HeroSectionProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b1e3d] pb-24 pt-14 text-white md:pb-28 md:pt-20">
      <Image
        src={image}
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1e3d]/95 via-[#0b1e3d]/75 to-[#0b1e3d]/20 rtl:bg-gradient-to-l" />

      <div className="container-page">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#e6cd9c]">{tagline}</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight md:text-5xl md:leading-tight">
            {title}
          </h1>
          <p className="mt-4 leading-relaxed text-white/85">{description}</p>
          {action && <div className="mt-6">{action}</div>}
        </div>
      </div>
    </section>
  );
}
