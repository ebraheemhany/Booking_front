import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { LocationValue } from "@/component_items/search/LocationPicker";

export interface SavedAddress {
  id: string;
  label: string;
  location: LocationValue;
}

export interface ProfileInfo {
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phone: string;
  country: string | null;
  birthDate: string;
}

interface ProfileState {
  info: ProfileInfo;
  /** صورة مصغّرة كـ data URL */
  photo: string | null;
  addresses: SavedAddress[];
}

const initialState: ProfileState = {
  info: {
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "+20",
    phone: "",
    country: null,
    birthDate: "",
  },
  photo: null,
  addresses: [],
};

/** ملف العميل محفوظ على جهازه لحد ما الـ backend يتوصل */
const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    updateInfo: (state, action: PayloadAction<Partial<ProfileInfo>>) => {
      Object.assign(state.info, action.payload);
    },
    setPhoto: (state, action: PayloadAction<string | null>) => {
      state.photo = action.payload;
    },
    addAddress: (state, action: PayloadAction<SavedAddress>) => {
      state.addresses.push(action.payload);
    },
    removeAddress: (state, action: PayloadAction<string>) => {
      state.addresses = state.addresses.filter((a) => a.id !== action.payload);
    },
    clearProfile: () => initialState,
  },
});

export const { updateInfo, setPhoto, addAddress, removeAddress, clearProfile } =
  profileSlice.actions;
export default profileSlice.reducer;
