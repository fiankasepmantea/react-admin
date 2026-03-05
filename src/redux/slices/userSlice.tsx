import { createSlice } from "@reduxjs/toolkit";
import { User } from "../../models/user";

interface UserState {
  user: User | null;
}

const initialState: UserState = {
  user: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
    },
    updateUser(state, action) {
      state.user = {
        ...(state.user || {}),
        ...action.payload,
      };
    },
    logoutUser(state) {
      state.user = null;
    },
  },
});

export const { setUser, updateUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;
