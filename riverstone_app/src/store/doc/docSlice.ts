import { createSlice } from "@reduxjs/toolkit";

export interface docState {
  loading: boolean;
  failed: any;
  folders: any;
  files: any;
  folder: any;
}

const initialState: docState = {
  loading: false,
  failed: null,
  folders: [],
  files: [],
  folder: null,
};

const docSlice = createSlice({
  name: "doc",
  initialState,
  reducers: {
    loading: (state) => {
      state.loading = true;
    },
    failed: (state, action) => {
      state.failed = action.payload;
      state.loading = false;
    },
    docsFolderLoaded: (state, action) => {
      state.folders = action.payload.results;
      state.loading = false;
    },
    folderFilesLoaded: (state, action) => {
      state.loading = false;
      state.files = action.payload.results;
    },
    folderAdded: (state, action) => {
      state.folder = action.payload;
    },
  },
});

export const {
  loading,
  failed,
  docsFolderLoaded,
  folderFilesLoaded,
  folderAdded,
} = docSlice.actions;

export default docSlice.reducer;
