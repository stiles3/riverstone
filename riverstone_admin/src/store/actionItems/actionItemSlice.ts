import { createSlice } from "@reduxjs/toolkit";
import { editedUpdate } from "../../utils/ReduxUtils";

interface actionItemState {
  loading: boolean;
  failed: any;
  actionItems: any;
  actionCats: any;
  actionItem: any;
}

const initialState: actionItemState = {
  loading: false,
  failed: null,
  actionItems: null,
  actionCats: null,
  actionItem: null,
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
    actionItemCatLoaded: (state, action) => {
      state.actionCats = action.payload;
      state.loading = false;
    },
    actionAdded: (state, action) => {
      state.loading = false;
      state.actionItems = {
        ...state.actionItems,
        results: [...state.actionItems.results, action.payload],
      };
    },
    actionUpdated: (state, action) => {
      state.loading = false;
      state.actionItems = {
        ...state.actionItems,
        results: editedUpdate(state.actionItems.results, action.payload),
      };
    },
    actionSelected: (state, action) => {
      state.actionItem = action.payload;
    },
  },
});

export const {
  loading,
  failed,
  actionItemLoaded,
  actionAdded,
  actionItemCatLoaded,
  actionSelected,
  actionUpdated,
} = actionItemSlice.actions;

export default actionItemSlice.reducer;
