import { createSlice } from "@reduxjs/toolkit";
import { getDateRange } from "../../utils/Helpers";

export interface AppState {
  loading: boolean;
  resources: any;
  dateRange: any;
}

const initialState: AppState = {
  loading: false,
  resources: null,
  dateRange: getDateRange(),
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    loading: (state) => {
      state.loading = true;
    },
    directoryLoaded: (state, action) => {
      state.loading = false;
      state.resources = action.payload;
    },
    failed: (state) => {
      state.loading = false;
    },
  },
});

export const { loading, directoryLoaded, failed } = appSlice.actions;

export default appSlice.reducer;
