import { createSlice } from "@reduxjs/toolkit";

interface paymentState {
  loading: boolean;
  failed: any;
  intent: any;
  walletTrans: any;
  paymentTrans: any;
}

const initialState: paymentState = {
  loading: false,
  failed: null,
  intent: null,
  walletTrans: null,
  paymentTrans: null,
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
    walletTransLoaded: (state, action) => {
      state.walletTrans = action.payload;
      state.loading = false;
    },
    paymentTransLoaded: (state, action) => {
      state.paymentTrans = action.payload;
      state.loading = false;
    },
  },
});

export const {
  loading,
  failed,
  paymentIntent,
  payOffline,
  paymentTransLoaded,
  walletTransLoaded,
} = paymentSlice.actions;

export default paymentSlice.reducer;
