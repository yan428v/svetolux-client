import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { ApiError, CreateOrderPayload, OrderRead } from "../types";
import { createOrder, getOrder } from "../api/orders";
import type { RootState } from "./index";

type Status = "idle" | "loading" | "succeeded" | "failed";

type OrdersState = {
  currentOrder: OrderRead | null;
  submitStatus: Status;
  fetchStatus: Status;
  error: string | null;
  errorCode: string | null;
};

const initialState: OrdersState = {
  currentOrder: null,
  submitStatus: "idle",
  fetchStatus: "idle",
  error: null,
  errorCode: null,
};

export const submitOrder = createAsyncThunk<OrderRead, CreateOrderPayload, { rejectValue: ApiError }>(
  "orders/submit",
  async (payload, { rejectWithValue }) => {
    try {
      return await createOrder(payload);
    } catch (err) {
      return rejectWithValue(err as ApiError);
    }
  },
);

export const fetchOrder = createAsyncThunk<OrderRead, number, { rejectValue: ApiError }>(
  "orders/fetch",
  async (id, { rejectWithValue }) => {
    try {
      return await getOrder(id);
    } catch (err) {
      return rejectWithValue(err as ApiError);
    }
  },
);

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    resetSubmit(state) {
      state.submitStatus = "idle";
      state.error = null;
      state.errorCode = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitOrder.pending, (state) => {
        state.submitStatus = "loading";
        state.error = null;
        state.errorCode = null;
      })
      .addCase(submitOrder.fulfilled, (state, action: PayloadAction<OrderRead>) => {
        state.submitStatus = "succeeded";
        state.currentOrder = action.payload;
      })
      .addCase(submitOrder.rejected, (state, action) => {
        state.submitStatus = "failed";
        state.error = action.payload?.message ?? "Failed to submit order";
        state.errorCode = action.payload?.code ?? null;
      })
      .addCase(fetchOrder.pending, (state) => {
        state.fetchStatus = "loading";
        state.error = null;
      })
      .addCase(fetchOrder.fulfilled, (state, action: PayloadAction<OrderRead>) => {
        state.fetchStatus = "succeeded";
        state.currentOrder = action.payload;
      })
      .addCase(fetchOrder.rejected, (state, action) => {
        state.fetchStatus = "failed";
        state.error = action.payload?.message ?? "Failed to load order";
      });
  },
});

export const ordersActions = ordersSlice.actions;
export default ordersSlice.reducer;

export const selectCurrentOrder = (state: RootState): OrderRead | null => state.orders.currentOrder;
export const selectOrderSubmitStatus = (state: RootState): Status => state.orders.submitStatus;
export const selectOrderFetchStatus = (state: RootState): Status => state.orders.fetchStatus;
export const selectOrderError = (state: RootState): string | null => state.orders.error;
