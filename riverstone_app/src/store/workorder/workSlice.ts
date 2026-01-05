import { createSlice } from "@reduxjs/toolkit";
import { getPendingWorkOrder } from "../../utils/Helpers";

export interface WorkState {
  loading: boolean;
  statuses: any;
  failed: any;
  types: any;
  works: any;
  attaches: any;
  work: any;
  attach: any;
  comments: any;
  comment: any;
  accs: any;
  acc: any;
  boardWorks: any;
  boardAccs: any;
  pendingWorks: any;
}

const initialState: WorkState = {
  loading: false,
  statuses: [],
  failed: null,
  types: [],
  works: null,
  attaches: [],
  attach: null,
  work: null,
  comments: [],
  comment: null,
  accs: null,
  acc: null,
  boardWorks: null,
  boardAccs: null,
  pendingWorks: 0,
};

const workSlice = createSlice({
  name: "work",
  initialState,
  reducers: {
    loading: (state) => {
      state.loading = true;
    },
    failed: (state, action) => {
      state.failed = action.payload;
      state.loading = false;
    },
    statusLoaded: (state, action) => {
      state.statuses = action.payload.results;
      state.loading = false;
    },
    typesLoaded: (state, action) => {
      state.loading = false;
      state.types = action.payload.results;
    },
    workSelect: (state, action) => {
      state.work = action.payload;
    },

    accSelect: (state, action) => {
      state.acc = action.payload;
    },
    workLoaded: (state, action) => {
      state.loading = false;
      state.works = action.payload;
      state.pendingWorks = getPendingWorkOrder(action.payload.results);
    },
    boardWorkLoaded: (state, action) => {
      state.loading = false;
      state.boardWorks = action.payload;
    },
    accLoaded: (state, action) => {
      state.loading = false;
      state.accs = action.payload;
    },
    boardAccLoaded: (state, action) => {
      state.loading = false;
      state.boardAccs = action.payload;
    },
    accAdded: (state, action) => {
      state.loading = false;
      state.accs = {
        ...state.accs,
        results: [...state.accs.results, action.payload],
      };
    },
    workOrderAdded: (state, action) => {
      state.loading = false;
      state.works = {
        ...state.works,
        results: [...state.works.results, action.payload],
      };
    },
    workOrderAttachment: (state, action) => {
      state.loading = false;
      state.attaches = [...state.attaches, action.payload];
    },
    workAttachmentsLoaded: (state, action) => {
      state.loading = false;
      state.attaches = action.payload.results;
    },
    workCommentsLoaded: (state, action) => {
      state.loading = false;
      state.comments = action.payload.results;
    },
    workOrderComment: (state, action) => {
      state.loading = false;
      state.comments = [...state.comments, action.payload];
    },
  },
});

export const {
  loading,
  failed,
  workLoaded,
  workSelect,
  statusLoaded,
  accAdded,
  accLoaded,
  workAttachmentsLoaded,
  workCommentsLoaded,
  workOrderComment,
  typesLoaded,
  workOrderAdded,
  accSelect,
  workOrderAttachment,
  boardAccLoaded,
  boardWorkLoaded,
} = workSlice.actions;

export default workSlice.reducer;
