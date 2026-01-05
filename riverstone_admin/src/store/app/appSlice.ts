import { createSlice } from "@reduxjs/toolkit";
import {
  formatAssocaitaionReport,
  formatReport,
  formatUserWallet,
  getDateRange,
} from "../../utils/Helpers";

interface AppState {
  loading: boolean;
  resources: any;
  searchList: any;
  key: any;
  reports: any;
  dateRange: any;
  reportRange: any;
  reportRange2: any;
  aging: any;
  wallets: any;
}

const initialState: AppState = {
  loading: false,
  resources: null,
  searchList: null,
  key: null,
  reports: null,
  dateRange: getDateRange(),
  reportRange: { start_date: "", end_date: "" },
  reportRange2: { start_date: "", end_date: "" },
  aging: null,

  wallets: null,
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
    userSearch: (state, action) => {
      state.loading = false;
      state.key = action.payload.key;
      state.searchList =
        action.payload.result.count === 1
          ? action.payload.result.results[0]
          : null;
    },
    reportLoaded: (state, action) => {
      state.loading = false;
      state.reports = formatAssocaitaionReport(action.payload);
    },
    setReportRange: (state, action) => {
      state.reportRange = {
        ...state.reportRange,
        start_date: action.payload.start_date,
        end_date: action.payload.end_date,
      };
    },
    setReportRange2: (state, action) => {
      state.reportRange2 = {
        ...state.reportRange2,
        start_date: action.payload.start_date,
        end_date: action.payload.end_date,
      };
    },
    agingLoaded: (state, action) => {
      state.loading = false;
      state.aging = formatReport(action.payload);
    },
    failed: (state) => {
      state.loading = false;
    },

    walletsLoaded: (state, action) => {
      state.loading = false;
      state.wallets = formatUserWallet(action.payload.results);
    },
    keySet: (state, action) => {
      state.loading = false;
      state.key = action.payload;
    },
  },
});

export const {
  loading,
  directoryLoaded,
  failed,
  userSearch,
  reportLoaded,
  setReportRange,
  setReportRange2,
  agingLoaded,
  walletsLoaded,
  keySet,
} = appSlice.actions;

export default appSlice.reducer;
