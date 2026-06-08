import { createSlice } from "@reduxjs/toolkit";

export const reelSlice = createSlice({
  name: "reel",
  initialState: {
    reel: null,
  },
  reducers: {
    video: (state, action) => {
      state.reel = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { video } = reelSlice.actions;
export const selectReel = (state) => state.counter?.reel;

export default reelSlice.reducer;
