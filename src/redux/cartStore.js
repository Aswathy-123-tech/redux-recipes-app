import { configureStore } from "@reduxjs/toolkit";
import recipeSlice from "./slices/recipeSlices";
import addSlice from "./slices/addSlice"; // 👈 import your add slice

const cartStore = configureStore({
  reducer: {
    recipeReducer: recipeSlice,
    addedRecipes: addSlice, // 👈 register it in store
  },
});

export default cartStore;
