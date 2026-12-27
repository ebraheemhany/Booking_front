import type { CarCardData } from "@/component_items/cars/CarCard";

// صور للموديل نفسه مش لسيارات الأسطول. مصادرها في data/imageCredits.ts.
// cutout نفس الصورة من غير خلفية، للكروت وصالة العرض.
// لما تصوّر سياراتك: حط الصورة في public/image وغيّر image هنا، وصور المعرض في data/carDetails.ts.
export const mockCars: CarCardData[] = [
  {
    specs: {
      id: "1",
      name: { ar: "شانجان CS55", en: "Changan CS55" },
      category: "comfort",
      image: "/image/car-changan-cs55.webp",
      cutout: "/image/cutout-changan-cs55.webp",
      seats: 4,
      luggage: 2,
      hasPrivateDriver: true,
      wheelchairAccessible: false,
    },
    pricing: {
      arrival: { price: 3300 },
      departure: { price: 3100 },
      private: { perHour: 350, kmIncluded: 150 },
      dailyRental: { price: 3800 },
    },
  },
  {
    specs: {
      id: "2",
      name: { ar: "تويوتا فورتشنر", en: "Toyota Fortuner" },
      category: "family",
      image: "/image/car-toyota-fortuner.webp",
      cutout: "/image/cutout-toyota-fortuner.webp",
      seats: 7,
      luggage: 4,
      hasPrivateDriver: true,
      wheelchairAccessible: false,
    },
    pricing: {
      arrival: { price: 3900 },
      departure: { price: 3700 },
      private: { perHour: 450, kmIncluded: 150 },
      dailyRental: { price: 4800 },
    },
  },
  {
    specs: {
      id: "3",
      name: { ar: "مرسيدس C200", en: "Mercedes C200" },
      category: "vip",
      image: "/image/car-mercedes-c200.webp",
      cutout: "/image/cutout-mercedes-c200.webp",
      seats: 4,
      luggage: 2,
      hasPrivateDriver: true,
      wheelchairAccessible: false,
    },
    pricing: {
      arrival: { price: 5200 },
      departure: { price: 4900 },
      private: { perHour: 650, kmIncluded: 150 },
      dailyRental: { price: 7000 },
    },
  },
  {
    specs: {
      id: "4",
      name: { ar: "شيفروليه أوبترا", en: "Chevrolet Optra" },
      category: "standard",
      image: "/image/car-chevrolet-optra.webp",
      cutout: "/image/cutout-chevrolet-optra.webp",
      seats: 4,
      luggage: 2,
      hasPrivateDriver: true,
      wheelchairAccessible: false,
    },
    pricing: {
      arrival: { price: 2500 },
      departure: { price: 2300 },
      private: { perHour: 250, kmIncluded: 150 },
      dailyRental: { price: 2800 },
    },
  },
  {
    specs: {
      id: "5",
      name: { ar: "هيونداي إلنترا", en: "Hyundai Elantra" },
      image: "/image/car-hyundai-elantra.webp",
      cutout: "/image/cutout-hyundai-elantra.webp",
      category: "comfort",
      seats: 4,
      luggage: 2,
      hasPrivateDriver: true,
      wheelchairAccessible: false,
    },
    pricing: {
      arrival: { price: 2700 },
      departure: { price: 2500 },
      private: { perHour: 350, kmIncluded: 150 },
      dailyRental: { price: 3800 },
    },
  },
  {
    specs: {
      id: "6",
      name: { ar: "كيا سبورتاج", en: "Kia Sportage" },
      category: "family",
      image: "/image/car-kia-sportage.webp",
      cutout: "/image/cutout-kia-sportage.webp",
      seats: 5,
      luggage: 3,
      hasPrivateDriver: true,
      wheelchairAccessible: false,
    },
    pricing: {
      arrival: { price: 3500 },
      departure: { price: 3300 },
      private: { perHour: 450, kmIncluded: 150 },
      dailyRental: { price: 4800 },
    },
  },
  {
    specs: {
      id: "7",
      name: { ar: "بي إم دبليو الفئة 5", en: "BMW 5 Series" },
      category: "vip",
      image: "/image/car-bmw-5.webp",
      cutout: "/image/cutout-bmw-5.webp",
      seats: 4,
      luggage: 2,
      hasPrivateDriver: true,
      wheelchairAccessible: false,
    },
    pricing: {
      arrival: { price: 6500 },
      departure: { price: 6200 },
      private: { perHour: 650, kmIncluded: 150 },
      dailyRental: { price: 7000 },
    },
  },
  {
    specs: {
      id: "8",
      name: { ar: "نيسان صني", en: "Nissan Sunny" },
      category: "standard",
      image: "/image/car-nissan-sunny.webp",
      cutout: "/image/cutout-nissan-sunny.webp",
      seats: 4,
      luggage: 2,
      hasPrivateDriver: true,
      wheelchairAccessible: false,
    },
    pricing: {
      arrival: { price: 2200 },
      departure: { price: 2000 },
      private: { perHour: 250, kmIncluded: 150 },
      dailyRental: { price: 2800 },
    },
  },
];
