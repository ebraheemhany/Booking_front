import Image from "next/image";

interface BlogCardProps {
  image: string;
  badgeLabel: string;
  title: string;
  description: string;
  date: string;
}

export function BlogCard({
  image,
  badgeLabel,
  title,
  description,
  date,
}: BlogCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <div className="relative aspect-16/9">
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="font-semibold text-brand">{badgeLabel}</span>
          <span className="text-muted-foreground">{date}</span>
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug">{title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </article>
  );
}
