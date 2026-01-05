import { createSlice } from "@reduxjs/toolkit";

interface notificationState {
  loading: boolean;
  failed: any;
  notifications: any;
  notification: any;
  broadcasts: any;
}

const initialState: notificationState = {
  loading: false,
  failed: null,
  notifications: [],
  notification: null,
  broadcasts: null,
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
    broadcastLoaded: (state, action) => {
      state.loading = false;
      state.broadcasts = action.payload;
    },
    broadcastAdded: (state, action) => {
      state.loading = false;
      state.broadcasts = {
        ...state.broadcasts,
        results: [...state.broadcasts.results, action.payload],
      };
    },
  },
});

export const {
  loading,
  failed,
  notificationLoaded,
  notificationSelected,
  notificationRead,
  broadcastAdded,
  broadcastLoaded,
} = notificationSlice.actions;

export default notificationSlice.reducer;
