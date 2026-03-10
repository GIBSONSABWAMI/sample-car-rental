import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setUsers: (state, action) => {
      state.list = action.payload;
    },
    editUser: (state, action) => {
      const { index, user } = action.payload;
      state.list[index] = user;
      localStorage.setItem("fakeUsers", JSON.stringify(state.list));
    },
    deleteUser: (state, action) => {
      state.list.splice(action.payload, 1);
      localStorage.setItem("fakeUsers", JSON.stringify(state.list));
    },
  },
});

export const { setUsers, editUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;