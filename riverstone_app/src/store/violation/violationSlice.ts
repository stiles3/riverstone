import { createSlice } from "@reduxjs/toolkit";

export interface violationState {
  loading: boolean;
  failed: any;
  violations: any;
  attaches: any;
  violation: any;
  boardViolations: any;
}

const initialState: violationState = {
  loading: false,
  failed: null,
  violations: null,
  attaches: [],
  violation: null,
  boardViolations: null,
};

const violationSlice = createSlice({
  name: "violation",
  initialState,
  reducers: {
    loading: (state) => {
      state.loading = true;
    },
    failed: (state, action) => {
      state.failed = action.payload;
      state.loading = false;
    },
    violationsLoaded: (state, action) => {
      state.violations = action.payload;
      state.loading = false;
    },
    boardVioLoaded: (state, action) => {
      state.boardViolations = action.payload;
      state.loading = false;
    },
    violationsAdded: (state) => {
      state.loading = false;
    },
    attachesAdded: (state) => {
      state.loading = false;
    },
    violationSelected: (state, action) => {
      state.violation = action.payload;
    },
    violationAttachesLoaded: (state, action) => {
      state.loading = false;
      state.attaches = [...state.attaches, action.payload];
    },
  },
});

export const {
  loading,
  failed,
  violationsLoaded,
  violationsAdded,
  attachesAdded,
  violationSelected,
  boardVioLoaded,
  violationAttachesLoaded,
} = violationSlice.actions;

export default violationSlice.reducer;
