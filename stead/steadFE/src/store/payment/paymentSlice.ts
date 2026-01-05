import { createSlice } from "@reduxjs/toolkit";

interface paymentState {
  loading: boolean;
  failed: any;
  intent: any;
}

const initialState: paymentState = {
  loading: false,
  failed: null,
  intent: null,
};

const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    loading: (state) => {
      state.loading = true;
    },
    failed: (state, action) => {
      state.failed = action.payload;
      state.loading = false;
    },
    paymentIntent: (state, action) => {
      state.intent = action.payload.results;
      state.loading = false;
    },
    payOffline: (state) => {
      state.loading = false;
    },
  },
});

export const { loading, failed, paymentIntent, payOffline } =
  paymentSlice.actions;

export default paymentSlice.reducer;
