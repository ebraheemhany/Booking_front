import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage"; // localStorage
import bookingReducer from "./slices/bookingSlice";
import staySearchReducer from "./slices/staySearchSlice";
import bookingsReducer from "./slices/bookingsSlice";
import profileReducer from "./slices/profileSlice";

const rootReducer = combineReducers({
  booking: bookingReducer,
  staySearch: staySearchReducer,
  bookings: bookingsReducer,
  profile: profileReducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["booking", "staySearch", "bookings", "profile"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// manualPersist: بيبدأ من StoreProvider بعد الـ hydration
export const persistor = persistStore(store, {
  manualPersist: true,
} as Parameters<typeof persistStore>[1]);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
