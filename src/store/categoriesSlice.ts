import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { ApiError, Category } from "../types";
import { getCategories } from "../api/categories";
import type { RootState } from "./index";

type Status = "idle" | "loading" | "succeeded" | "failed";

type CategoriesState = {
  byId: Record<number, Category>;
  ids: number[];
  status: Status;
  error: string | null;
};

const initialState: CategoriesState = {
  byId: {},
  ids: [],
  status: "idle",
  error: null,
};

export const fetchCategories = createAsyncThunk<Category[], void, { rejectValue: ApiError }>(
  "categories/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await getCategories();
    } catch (err) {
      return rejectWithValue(err as ApiError);
    }
  },
);

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action: PayloadAction<Category[]>) => {
        state.status = "succeeded";
        state.ids = action.payload.map((c) => c.id);
        state.byId = {};
        for (const c of action.payload) {
          state.byId[c.id] = c;
        }
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload?.message ?? "Failed to load categories";
      });
  },
});

export default categoriesSlice.reducer;

export const selectCategoriesStatus = (state: RootState): Status => state.categories.status;
export const selectCategoryName = (id: number | null) => (state: RootState): string => {
  if (id === null) return "—";
  return state.categories.byId[id]?.name ?? "—";
};
