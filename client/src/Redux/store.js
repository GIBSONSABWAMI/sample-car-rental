import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "./usersSlice";
import vehiclesReducer from "./vehiclesSlice";
import bookingsReducer from "./bookingsSlice";
import settingsReducer from "./settingsSlice";

export const store = configureStore({
  reducer: {
    users: usersReducer,
    vehicles: vehiclesReducer,
    bookings: bookingsReducer,
    settings: settingsReducer,
  },
});