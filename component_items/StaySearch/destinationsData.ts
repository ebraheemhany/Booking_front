export interface DestinationOption {
  key: string;
  icon: "mountain" | "building" | "wave" | "sun";
}

/** كل وجهة هنا ليها إقامة واحدة على الأقل في mockHotelDetails */
export const popularDestinations: DestinationOption[] = [
  { key: "cairo", icon: "building" },
  { key: "giza", icon: "mountain" },
  { key: "luxor", icon: "sun" },
  { key: "aswan", icon: "sun" },
  { key: "hurghada", icon: "wave" },
  { key: "sharmElSheikh", icon: "wave" },
  { key: "dahab", icon: "mountain" },
  { key: "alexandria", icon: "building" },
  { key: "northCoast", icon: "wave" },
  { key: "marsaMatrouh", icon: "sun" },
];
