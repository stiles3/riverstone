import { createSlice } from "@reduxjs/toolkit";
import { deleteFromState, editedUpdate } from "../../utils/ReduxUtils";

interface docState {
  loading: boolean;
  failed: any;
  folders: any;
  files: any;
  file: any;
  folder: any;
}

const initialState: docState = {
  loading: false,
  failed: null,
  folders: [],
  files: [],
  file: null,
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
    docsFolderAdded: (state, action) => {
      state.folders = [...state.folders, action.payload];
      state.loading = false;
    },
    folderFilesLoaded: (state, action) => {
      state.loading = false;
      state.files = action.payload.results;
    },
    folderFilesAdded: (state, action) => {
      state.loading = false;
      state.files = [...state.files, action.payload];
    },
    folderFilesEdited: (state, action) => {
      state.loading = false;
      state.files = editedUpdate(state.files, action.payload);
    },
    folderFilesDeleted: (state, action) => {
      state.loading = false;
      state.files = deleteFromState(state.files, action.payload);
    },
    fileSelected: (state, action) => {
      state.loading = false;
      state.file = action.payload;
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
  docsFolderAdded,
  folderFilesAdded,
  folderFilesEdited,
  fileSelected,
  folderAdded,
  folderFilesDeleted,
} = docSlice.actions;

export default docSlice.reducer;
