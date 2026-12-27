import type { CarCardData } from "@/component_items/cars/CarCard";
import { mockCars } from "./mockCars";

export interface CarDetailData extends CarCardData {
  images: string[];
  description: { ar: string; en: string };
  /** عدد الحجوزات الفعلي — سيبه فاضي لو مفيش رقم حقيقي */
  bookingsCount?: number;
}

type CarExtras = Omit<CarDetailData, keyof CarCardData>;

const carDetails: Record<string, CarExtras> = {
  "1": {
    images: ["/image/car-changan-cs55.webp"],
    description: {
      ar: "سيارة SUV مريحة ومناسبة للتنقل داخل القاهرة وخدمات التوصيل للمطار.",
      en: "A comfortable SUV, ideal for trips around Cairo and airport transfers.",
    },
  },
  "2": {
    images: ["/image/car-toyota-fortuner.webp"],
    description: {
      ar: "سيارة عائلية واسعة بمساحة كبيرة للركاب والأمتعة، مناسبة للرحلات الطويلة.",
      en: "A spacious family SUV with room for passengers and luggage on longer trips.",
    },
  },
  "3": {
    images: ["/image/car-mercedes-c200.webp"],
    description: {
      ar: "سيارة فاخرة بتصميم أنيق وقيادة مريحة لخدمة رجال الأعمال والمناسبات.",
      en: "A premium sedan with an elegant design for business trips and special occasions.",
    },
  },
  "4": {
    images: ["/image/car-chevrolet-optra.webp"],
    description: {
      ar: "سيارة عملية واقتصادية للاستخدام اليومي والتنقل داخل المدينة.",
      en: "A practical and economical car for daily use and city transfers.",
    },
  },
  "5": {
    images: ["/image/car-hyundai-elantra.webp"],
    description: {
      ar: "سيارة سيدان مريحة وهادئة، مناسبة للرحلات الفردية والعائلية.",
      en: "A quiet and comfortable sedan for individual and family trips.",
    },
  },
  "6": {
    images: ["/image/car-kia-sportage.webp"],
    description: {
      ar: "سيارة SUV عائلية تجمع بين الراحة والمساحة وسهولة الحركة.",
      en: "A family SUV combining comfort, space, and easy handling.",
    },
  },
  "7": {
    images: ["/image/car-bmw-5.webp"],
    description: {
      ar: "تجربة فاخرة مع مساحة داخلية واسعة وخصوصية عالية أثناء الرحلة.",
      en: "A premium experience with a spacious interior and extra privacy.",
    },
  },
  "8": {
    images: ["/image/car-nissan-sunny.webp"],
    description: {
      ar: "اختيار اقتصادي وعملي للتنقلات اليومية وخدمات المطار.",
      en: "A practical and economical choice for daily trips and airport transfers.",
    },
  },
};

/** بيانات صفحة السيارة: الأساسي من mockCars والصور والوصف من هنا */
export function getCarDetails(id: string): CarDetailData | null {
  const car = mockCars.find(({ specs }) => specs.id === id);
  const details = carDetails[id];
  if (!car || !details) return null;

  return {
    ...car,
    ...details,
    specs: { ...car.specs, image: details.images[0] },
  };
}
