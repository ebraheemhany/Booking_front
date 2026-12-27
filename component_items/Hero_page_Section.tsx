import Image from "next/image";

interface HeroSectionProps {
  tagline: string;
  title: string;
  description: string;
  image?: string;
  /** زرار تحت الوصف */
  action?: React.ReactNode;
}

/** رأس الصفحات الداخلية. الهيدر شفاف فوقه وشريط البحث بيطلع على حافته السفلية. */
export function HeroSection({
  tagline,
  title,
  description,
  image = "/image/hero_car.webp",
  action,
}: HeroSectionProps) {
  return (
    <section className="relative isolate flex min-h-[32rem] items-end overflow-hidden bg-night text-white md:min-h-[40rem]">
      <Image
        src={image}
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover object-[60%_50%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-black/45" />
      <div className="container-page pb-24 pt-32 md:pb-28">
        <p className="text-white/90">{tagline}</p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-[1.15] md:text-6xl md:leading-[1.12] rtl:leading-[1.35] rtl:md:leading-[1.3]">
          {title}
        </h1>
        <p className="mt-4 max-w-xl whitespace-pre-line leading-relaxed text-white/90 md:text-lg">
          {description}
        </p>
        {action && <div className="mt-7">{action}</div>}
      </div>
    </section>
  );
}
