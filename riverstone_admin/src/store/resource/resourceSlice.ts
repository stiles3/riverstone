import { createSlice } from "@reduxjs/toolkit";

interface resourceState {
  loading: boolean;
  failed: any;
  resources: any;
  resource: any;
  owners: any;
}

const initialState: resourceState = {
  loading: false,
  failed: null,
  resources: null,
  resource: null,
  owners: [],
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
    resourceLoaded: (state, action) => {
      state.resources = action.payload;
      state.loading = false;
    },
    resourceSelected: (state, action) => {
      state.resource = action.payload;
    },
    resourceOwnersLoaded: (state, action) => {
      state.loading = false;
      state.owners = action.payload.results;
    },
    resourceOwnersAdded: (state, action) => {
      state.loading = false;
      state.owners = [...state.owners, action.payload];
    },
    reseourceAdded: (state, action) => {
      state.loading = false;
      state.resources = {
        ...state.resources,
        results: [...state.resources.results, action.payload],
      };
    },
  },
});

export const {
  loading,
  failed,
  resourceOwnersLoaded,
  reseourceAdded,
  resourceLoaded,
  resourceSelected,
  resourceOwnersAdded,
} = resourceSlice.actions;

export default resourceSlice.reducer;
