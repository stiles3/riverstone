import { createSlice } from "@reduxjs/toolkit";

export interface actionItemState {
  loading: boolean;
  failed: any;
  actionItems: any;
}

const initialState: actionItemState = {
  loading: false,
  failed: null,
  actionItems: null,
};

const actionItemSlice = createSlice({
  name: "actionItem",
  initialState,
  reducers: {
    loading: (state) => {
      state.loading = true;
    },
    failed: (state, action) => {
      state.failed = action.payload;
      state.loading = false;
    },
    actionItemLoaded: (state, action) => {
      state.actionItems = action.payload;
      state.loading = false;
    },
  },
});

export const { loading, failed, actionItemLoaded } = actionItemSlice.actions;

export default actionItemSlice.reducer;
