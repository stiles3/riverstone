import { createSlice } from "@reduxjs/toolkit";

export interface notificationState {
  loading: boolean;
  failed: any;
  notifications: any;
  notification: any;
}

const initialState: notificationState = {
  loading: false,
  failed: null,
  notifications: [],
  notification: null,
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    loading: (state) => {
      state.loading = true;
    },
    failed: (state, action) => {
      state.failed = action.payload;
      state.loading = false;
    },
    notificationLoaded: (state, action) => {
      state.notifications = action.payload.results;
      state.loading = false;
    },

    notificationSelected: (state, action) => {
      state.notification = action.payload;
    },
    notificationRead: (state) => {
      state.loading = false;
    },
  },
});

export const {
  loading,
  failed,
  notificationLoaded,
  notificationSelected,
  notificationRead,
} = notificationSlice.actions;

export default notificationSlice.reducer;
