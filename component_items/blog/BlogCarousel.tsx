"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { CarouselDots } from "../CarouselDots";
import { SectionHeader } from "../SectionHeader";
import { BlogCard } from "./BlogCard";

// صفحات المقالات (/blog/...) لسه مش موجودة، فالكروت معروضة من غير روابط
// بدل ما تودّي الزائر لصفحة 404. ضيف الروابط هنا لما الصفحات تتعمل.
const posts = [
  { id: "roadTrip", image: "/image/travel_blog.png" },
  { id: "carGuide", image: "/image/car_1.webp" },
  { id: "airportGuide", image: "/image/air_1.jpg" },
] as const;

export function BlogCarousel() {
  const locale = useLocale();
  const t = useTranslations("BlogSection");
  const [api, setApi] = useState<CarouselApi>();

  return (
    <section className="border-y border-border bg-muted/50 py-16 md:py-24">
      <div className="container-page">
        <SectionHeader eyebrow={t("eyebrow")} title={t("title")} />
        <Carousel
          setApi={setApi}
          opts={{ direction: locale === "ar" ? "rtl" : "ltr", align: "start" }}
        >
          <CarouselContent>
            {posts.map((post) => (
              <CarouselItem key={post.id} className="sm:basis-1/2 lg:basis-1/3">
                <BlogCard
                  image={post.image}
                  badgeLabel={t(`posts.${post.id}.badge`)}
                  title={t(`posts.${post.id}.title`)}
                  description={t(`posts.${post.id}.description`)}
                  date={t(`dates.${post.id}`)}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselDots api={api} />
        </Carousel>
      </div>
    </section>
  );
}
