/**
 * مصادر الصور ورخصها. الرخص دي بتشترط ذكر المصور، فماتشيلش الصفحة
 * طول ما الصور مستخدمة. كل الصور من Wikimedia Commons.
 */
export interface ImageCredit {
  image: string;
  file: string;
  author: string;
  license: string;
}

const LICENSE_URLS: Record<string, string> = {
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
};

export const licenseUrl = (license: string) => LICENSE_URLS[license];
export const sourceUrl = (file: string) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;

export const imageCredits: ImageCredit[] = [
  {
    image: "/image/car-changan-cs55.webp",
    file: "Changan CS55 Plus II 009.jpg",
    author: "SAIC GM sucks",
    license: "CC BY-SA 4.0",
  },
  {
    image: "/image/car-toyota-fortuner.webp",
    file: "2021 Toyota Fortuner 2.4 TRD Sportivo (Indonesia) front view.jpg",
    author: "Andra Febrian",
    license: "CC BY-SA 4.0",
  },
  {
    image: "/image/car-mercedes-c200.webp",
    file: "2024 Mercedes-Benz W206 C180 Avantgarde in Mojave Silver, front right, 07-10-2024.jpg",
    author: "Ethan Llamas",
    license: "CC BY-SA 4.0",
  },
  {
    image: "/image/car-chevrolet-optra.webp",
    file: "2010 Chevrolet Optra LS, 08-08-2024.jpg",
    author: "El-Memo03",
    license: "CC BY 4.0",
  },
  {
    image: "/image/car-hyundai-elantra.webp",
    file: "2021 Hyundai Elantra Limited in Quartz White, front right.jpg",
    author: "Mr.choppers",
    license: "CC BY-SA 3.0",
  },
  {
    image: "/image/car-kia-sportage.webp",
    file: "Kia Sportage (NQ5) in White, front left.jpg",
    author: "Benespit",
    license: "CC BY-SA 4.0",
  },
  {
    image: "/image/car-bmw-5.webp",
    file: "BMW G60 550e 1X7A1829.jpg",
    author: "Alexander-93",
    license: "CC BY-SA 4.0",
  },
  {
    image: "/image/car-nissan-sunny.webp",
    file: "2018 Nissan Almera 1.5 front.jpg",
    author: "LuvsMG481",
    license: "CC BY-SA 4.0",
  },
  {
    image: "/image/egypt-felucca.webp",
    file: "Aswan - panoramio (20).jpg",
    author: "Merlin UK",
    license: "CC BY-SA 3.0",
  },
  {
    image: "/image/egypt-giza-sunset.webp",
    file: "Pyramids of Egypt.jpg",
    author: "Aya Mahmoud Naguib Ibrahim",
    license: "CC BY-SA 4.0",
  },
  {
    image: "/image/egypt-philae.webp",
    file: "PHILAE TEMPLE DETAILS.jpg",
    author: "Hesham Farouk Ragab",
    license: "CC BY-SA 4.0",
  },
  {
    image: "/image/stay-cairo.webp",
    file: "The River Nile, Cairo, Egypt.JPG",
    author: "Rjruiziii",
    license: "CC BY-SA 3.0",
  },
  {
    image: "/image/stay-north-coast.webp",
    file: "Al Alamein Hotel.jpg",
    author: "Michelle Santos",
    license: "CC BY-SA 4.0",
  },
  {
    image: "/image/stay-hurghada.webp",
    file: "Sheraton Rd, Qesm Hurghada, Red Sea Governorate, Egypt - panoramio.jpg",
    author: "© Hassan Gaafar",
    license: "CC BY 3.0",
  },
  {
    image: "/image/stay-giza.webp",
    file: "All Gizah Pyramids.jpg",
    author: "Ricardo Liberato",
    license: "CC BY-SA 2.0",
  },
  {
    image: "/image/stay-aswan.webp",
    file: "Nile River, Feluccas 2, Aswan, Egypt.jpg",
    author: "Vyacheslav Argenberg",
    license: "CC BY 4.0",
  },
  {
    image: "/image/stay-nubian.webp",
    file: "Nubian House, Nagaa Suhayl Gharb, AG, EGY (48026553433).jpg",
    author: "Warren LeMay",
    license: "CC0",
  },
  {
    image: "/image/stay-matrouh.webp",
    file: "AgibaBeach.jpg",
    author: "Roland Unger",
    license: "CC BY-SA 3.0",
  },
  {
    image: "/image/stay-luxor.webp",
    file: "Luxor Temple - Egypt.JPG",
    author: "Mohammed Moussa",
    license: "CC BY-SA 4.0",
  },
  {
    image: "/image/stay-sharm.webp",
    file: "Gold Beach at Ras Um Sid Bay.jpg",
    author: "Serhio Magpie",
    license: "CC BY 4.0",
  },
  {
    image: "/image/stay-alexandria.webp",
    file: "Alexandria Corniche Beach.JPG",
    author: "Jpatokal",
    license: "CC BY-SA 4.0",
  },
  {
    image: "/image/stay-dahab.webp",
    file: "Dahab, Sinai, Egypt (2056153184).jpg",
    author: "jay8085",
    license: "CC BY 2.0",
  },
];
