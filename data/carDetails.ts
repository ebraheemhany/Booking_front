import type { CarCardData } from "@/component_items/cars/CarCard";
import { mockCars } from "./mockCars";

export interface CarDetailData extends CarCardData {
  images: string[];
  description: { ar: string; en: string };
  bookingsCount: number;
}

type CarExtras = Omit<CarDetailData, keyof CarCardData>;

const carDetails: Record<string, CarExtras> = {
  "1": {
    images: ["/image/car_1.webp", "/image/car_2.webp", "/image/car_3.jfif"],
    description: {
      ar: "سيارة SUV مريحة ومناسبة للتنقل داخل القاهرة وخدمات التوصيل للمطار.",
      en: "A comfortable SUV, ideal for trips around Cairo and airport transfers.",
    },
    bookingsCount: 1524,
  },
  "2": {
    images: ["/image/car_2.webp", "/image/car_1.webp", "/image/car_4.jpg"],
    description: {
      ar: "سيارة عائلية واسعة بمساحة كبيرة للركاب والأمتعة، مناسبة للرحلات الطويلة.",
      en: "A spacious family SUV with room for passengers and luggage on longer trips.",
    },
    bookingsCount: 1180,
  },
  "3": {
    images: ["/image/car_3.jfif", "/image/car_1.webp", "/image/car_2.webp"],
    description: {
      ar: "سيارة فاخرة بتصميم أنيق وقيادة مريحة لخدمة رجال الأعمال والمناسبات.",
      en: "A premium sedan with an elegant design for business trips and special occasions.",
    },
    bookingsCount: 936,
  },
  "4": {
    images: ["/image/car_4.jpg", "/image/car_1.webp", "/image/car_3.jfif"],
    description: {
      ar: "سيارة عملية واقتصادية للاستخدام اليومي والتنقل داخل المدينة.",
      en: "A practical and economical car for daily use and city transfers.",
    },
    bookingsCount: 804,
  },
  "5": {
    images: ["/image/car_1.webp", "/image/car_4.jpg", "/image/car_2.webp"],
    description: {
      ar: "سيارة سيدان مريحة وهادئة، مناسبة للرحلات الفردية والعائلية.",
      en: "A quiet and comfortable sedan for individual and family trips.",
    },
    bookingsCount: 742,
  },
  "6": {
    images: ["/image/car_2.webp", "/image/car_4.jpg", "/image/car_1.webp"],
    description: {
      ar: "سيارة SUV عائلية تجمع بين الراحة والمساحة وسهولة الحركة.",
      en: "A family SUV combining comfort, space, and easy handling.",
    },
    bookingsCount: 688,
  },
  "7": {
    images: ["/image/car_3.jfif", "/image/car_2.webp", "/image/car_4.jpg"],
    description: {
      ar: "تجربة فاخرة مع مساحة داخلية واسعة وخصوصية عالية أثناء الرحلة.",
      en: "A premium experience with a spacious interior and extra privacy.",
    },
    bookingsCount: 521,
  },
  "8": {
    images: ["/image/car_4.jpg", "/image/car_1.webp", "/image/car_3.jfif"],
    description: {
      ar: "اختيار اقتصادي وعملي للتنقلات اليومية وخدمات المطار.",
      en: "A practical and economical choice for daily trips and airport transfers.",
    },
    bookingsCount: 467,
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
