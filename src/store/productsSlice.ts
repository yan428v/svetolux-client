import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { ApiError, Product } from "../types";
import { getProduct, getProducts } from "../api/products";
import type { RootState } from "./index";

type Status = "idle" | "loading" | "succeeded" | "failed";

type ProductsState = {
  byId: Record<number, Product>;
  ids: number[];
  listStatus: Status;
  itemStatus: Record<number, Status>;
  error: string | null;
};

const initialState: ProductsState = {
  byId: {},
  ids: [],
  listStatus: "idle",
  itemStatus: {},
  error: null,
};

export const fetchProducts = createAsyncThunk<Product[], void, { rejectValue: ApiError }>(
  "products/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await getProducts();
    } catch (err) {
      return rejectWithValue(err as ApiError);
    }
  },
);

export const fetchProductById = createAsyncThunk<Product, number, { rejectValue: ApiError }>(
  "products/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      return await getProduct(id);
    } catch (err) {
      return rejectWithValue(err as ApiError);
    }
  },
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.listStatus = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.listStatus = "succeeded";
        state.ids = action.payload.map((p) => p.id);
        state.byId = {};
        for (const p of action.payload) {
          state.byId[p.id] = p;
        }
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.listStatus = "failed";
        state.error = action.payload?.message ?? "Failed to load products";
      })
      .addCase(fetchProductById.pending, (state, action) => {
        state.itemStatus[action.meta.arg] = "loading";
      })
      .addCase(fetchProductById.fulfilled, (state, action: PayloadAction<Product>) => {
        const product: Product = action.payload;
        state.byId[product.id] = product;
        state.itemStatus[product.id] = "succeeded";
        if (!state.ids.includes(product.id)) {
          state.ids.push(product.id);
        }
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.itemStatus[action.meta.arg] = "failed";
        state.error = action.payload?.message ?? "Failed to load product";
      });
  },
});

export default productsSlice.reducer;

export const selectAllProducts = (state: RootState): Product[] =>
  state.products.ids.map((id) => state.products.byId[id]);
export const selectProductsListStatus = (state: RootState): Status => state.products.listStatus;
export const selectProductsError = (state: RootState): string | null => state.products.error;
export const selectProductById = (id: number) => (state: RootState): Product | undefined =>
  state.products.byId[id];
export const selectProductStatus = (id: number) => (state: RootState): Status =>
  state.products.itemStatus[id] ?? "idle";
