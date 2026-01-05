import { createSlice } from "@reduxjs/toolkit";
import { getPendingInvoice } from "../../utils/Helpers";

interface invoiceState {
  loading: boolean;
  failed: any;
  invoices: any;
  invoice: any;
  pending: any;
}

const initialState: invoiceState = {
  loading: false,
  failed: null,
  invoices: [],
  invoice: null,
  pending: 0,
};

const invoiceSlice = createSlice({
  name: "invoice",
  initialState,
  reducers: {
    loading: (state) => {
      state.loading = true;
    },
    failed: (state, action) => {
      state.failed = action.payload;
      state.loading = false;
    },
    invoiceLoaded: (state, action) => {
      state.invoices = action.payload.results;
      state.loading = false;
      state.pending = getPendingInvoice(action.payload.results);
    },
    invoiceAdded: (state, action) => {
      state.loading = false;
      state.invoices = [...state.invoices, action.payload];
    },
    invoiceApproved: (state) => {
      state.loading = false;
    },
    invoiceSelected: (state, action) => {
      state.invoice = action.payload;
    },
  },
});

export const {
  loading,
  failed,
  invoiceAdded,
  invoiceLoaded,
  invoiceSelected,
  invoiceApproved,
} = invoiceSlice.actions;

export default invoiceSlice.reducer;
