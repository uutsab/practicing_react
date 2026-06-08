import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./feature/reelSlice";

export default configureStore({
  reducer: {
    counter: counterReducer,
  },
});
