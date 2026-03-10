import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: JSON.parse(localStorage.getItem("fakeVehicles")) || []
};

const vehiclesSlice = createSlice({
  name: "vehicles",
  initialState,
  reducers: {

    setVehicles: (state, action) => {
      state.list = action.payload;
      localStorage.setItem("fakeVehicles", JSON.stringify(state.list));
    },

    addVehicle: (state, action) => {
      state.list.push(action.payload);
      localStorage.setItem("fakeVehicles", JSON.stringify(state.list));
    },

    editVehicle: (state, action) => {
      const { index, vehicle } = action.payload;
      state.list[index] = vehicle;
      localStorage.setItem("fakeVehicles", JSON.stringify(state.list));
    },

    deleteVehicle: (state, action) => {
      state.list.splice(action.payload, 1);
      localStorage.setItem("fakeVehicles", JSON.stringify(state.list));
    }

  }
});

export const {
  setVehicles,
  addVehicle,
  editVehicle,
  deleteVehicle
} = vehiclesSlice.actions;

export default vehiclesSlice.reducer;