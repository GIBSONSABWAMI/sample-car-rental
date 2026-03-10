import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: JSON.parse(localStorage.getItem("fakeBookings")) || []
};

const bookingsSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {

    setBookings: (state, action) => {
      state.list = action.payload;
      localStorage.setItem("fakeBookings", JSON.stringify(state.list));
    },

    addBooking: (state, action) => {
      state.list.push(action.payload);
      localStorage.setItem("fakeBookings", JSON.stringify(state.list));
    },

    updateBookingStatus: (state, action) => {
      const { index, status } = action.payload;
      state.list[index].status = status;
      localStorage.setItem("fakeBookings", JSON.stringify(state.list));
    },

    deleteBooking: (state, action) => {
      state.list.splice(action.payload, 1);
      localStorage.setItem("fakeBookings", JSON.stringify(state.list));
    }

  }
});

export const {
  setBookings,
  addBooking,
  updateBookingStatus,
  deleteBooking
} = bookingsSlice.actions;

export default bookingsSlice.reducer;