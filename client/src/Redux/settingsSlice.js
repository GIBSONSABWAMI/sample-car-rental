import { createSlice } from "@reduxjs/toolkit";

const initialState = JSON.parse(localStorage.getItem("systemSettings")) || {
  currency: "USD",
  taxRate: 10,
  bookingLimit: 30,
  maintenanceMode: false,
  notifications: true
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,

  reducers: {

    updateCurrency: (state, action) => {
      state.currency = action.payload;
      localStorage.setItem("systemSettings", JSON.stringify(state));
    },

    updateTaxRate: (state, action) => {
      state.taxRate = action.payload;
      localStorage.setItem("systemSettings", JSON.stringify(state));
    },

    updateBookingLimit: (state, action) => {
      state.bookingLimit = action.payload;
      localStorage.setItem("systemSettings", JSON.stringify(state));
    },

    toggleMaintenanceMode: (state) => {
      state.maintenanceMode = !state.maintenanceMode;
      localStorage.setItem("systemSettings", JSON.stringify(state));
    },

    toggleNotifications: (state) => {
      state.notifications = !state.notifications;
      localStorage.setItem("systemSettings", JSON.stringify(state));
    }

  }
});

export const {
  updateCurrency,
  updateTaxRate,
  updateBookingLimit,
  toggleMaintenanceMode,
  toggleNotifications
} = settingsSlice.actions;

export default settingsSlice.reducer;