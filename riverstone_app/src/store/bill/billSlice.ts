import { createSlice } from "@reduxjs/toolkit";
import { sortBill } from "../../utils/Helpers";

export interface billState {
  loading: boolean;
  failed: any;
  bills: any;
  bill: any;
  billables: any;
  billable: any;
  cummulated: any;
  intent: any;
  completed: any;
  history: any;
  singleHistory: any;
  walletHistory: any;
  walletIntent: any;
  propertyHistory: any;
}

const initialState: billState = {
  loading: false,
  failed: null,
  bills: null,
  bill: null,
  billables: [],
  billable: null,
  cummulated: null,
  intent: null,
  completed: null,
  history: [],
  singleHistory: null,
  walletHistory: null,
  walletIntent: null,
  propertyHistory: null,
};

const billSlice = createSlice({
  name: "bill",
  initialState,
  reducers: {
    loading: (state) => {
      state.loading = true;
    },
    failed: (state, action) => {
      state.failed = action.payload;
      state.loading = false;
    },
    billLoaded: (state, action) => {
      state.bills = action.payload;
      state.loading = false;
    },

    billSelected: (state, action) => {
      state.bill = action.payload;
    },
    billableLoaded: (state, action) => {
      state.loading = false;
      let x = action.payload.results;
      let sortedData = sortBill(x);
      state.billables = sortedData.unpaid;
      state.history = sortedData.paid;
    },
    billableSelected: (state, action) => {
      state.billable = action.payload;
    },
    billCummulated: (state, action) => {
      state.cummulated = action.payload;
    },
    billIntent: (state, action) => {
      state.loading = false;
      state.intent = action.payload;
    },
    billCompleted: (state, action) => {
      state.loading = false;
      state.completed = action.payload;
    },
    historySet: (state, action) => {
      state.singleHistory = action.payload;
    },
    walletHistory: (state, action) => {
      state.loading = false;
      state.walletHistory = action.payload;
    },
    propertyHistory: (state, action) => {
      state.loading = false;
      state.propertyHistory = action.payload;
    },
    walletIntent: (state, action) => {
      state.loading = false;
      state.walletIntent = action.payload;
    },
    resetWalletIntent: (state) => {
      state.walletIntent = null;
    },
  },
});

export const {
  failed,
  loading,
  billIntent,
  billLoaded,
  historySet,
  walletIntent,
  billSelected,
  billCompleted,
  walletHistory,
  billableLoaded,
  billCummulated,
  propertyHistory,
  billableSelected,
  resetWalletIntent,
} = billSlice.actions;

export default billSlice.reducer;
