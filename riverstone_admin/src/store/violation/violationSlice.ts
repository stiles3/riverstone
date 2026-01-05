import { createSlice } from "@reduxjs/toolkit";
import { editedUpdate } from "../../utils/ReduxUtils";
import { getPendingViolation } from "../../utils/Helpers";

interface violationState {
  loading: boolean;
  failed: any;
  violations: any;
  attaches: any;
  violation: any;
  pending: any;
}

const initialState: violationState = {
  loading: false,
  failed: null,
  violations: null,
  attaches: [],
  violation: null,
  pending: 0,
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
      state.pending = getPendingViolation(action.payload.results);
    },
    violationUpdated: (state, action) => {
      state.loading = false;
      state.violation = {
        ...state.violation,
        results: editedUpdate(state.violation.results, action.payload),
      };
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
  violationUpdated,
  violationAttachesLoaded,
} = violationSlice.actions;

export default violationSlice.reducer;
