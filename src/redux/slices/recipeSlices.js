import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk("recipe/fetchProducts", async () => {
  const result = await axios.get("https://dummyjson.com/recipes");
  // ✅ Correct key is recipes
  sessionStorage.setItem("allrecipes", JSON.stringify(result.data.recipes));
  return result.data.recipes;
});

const recipeSlice = createSlice({
  name: "recipe",
  initialState: {
    allRecipes: [],
    loading: false,
    errorMsg: "",
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.allRecipes = [];
      state.loading = true;
      state.errorMsg = "";
    });

    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.allRecipes = action.payload;
      state.loading = false;
      state.errorMsg = "";
    });

    builder.addCase(fetchProducts.rejected, (state) => {
      state.allRecipes = [];
      state.loading = false;
      state.errorMsg = "API call failed";
    });
  },
});

export default recipeSlice.reducer;
