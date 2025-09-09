import { createSlice } from "@reduxjs/toolkit";

const addSlice = createSlice({
  name: "addedRecipes",
  initialState: [],
  reducers: {
    addRecipe: (state, action) => {
      // prevent duplicates
      const exists = state.find((r) => r.id === action.payload.id);
      if (!exists) {
        state.push(action.payload);
      }
    },
    removeRecipe: (state, action) => {
      return state.filter((r) => r.id !== action.payload);
    },
    clearRecipes: () => {
      return [];
    },
  },
});

export const { addRecipe, removeRecipe, clearRecipes } = addSlice.actions;
export default addSlice.reducer;
