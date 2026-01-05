import { createSlice } from "@reduxjs/toolkit";

interface resourceState {
  loading: boolean;
  failed: any;
}

const initialState: resourceState = {
  loading: false,
  failed: null,
};

const resourceSlice = createSlice({
  name: "resource",
  initialState,
  reducers: {
    loading: (state) => {
      state.loading = true;
    },
    failed: (state, action) => {
      state.failed = action.payload;
      state.loading = false;
    },
    residentAdded: (state) => {
      state.loading = false;
    },
  },
});

export const { loading, failed, residentAdded } = resourceSlice.actions;

export default resourceSlice.reducer;
