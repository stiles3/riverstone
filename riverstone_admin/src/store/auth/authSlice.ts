import { createSlice } from "@reduxjs/toolkit";
import { checkIdInArray } from "../../utils/Helpers";

interface authState {
  loading: boolean;
  isAuth: boolean;
  user: any;
  failed: any;
  resources: any;
  resource: any;
  controller: any;
  profile: any;
}

const initialState: authState = {
  loading: true,
  isAuth: false,
  user: null,
  failed: null,
  resources: [],
  resource: null,
  controller: null,
  profile: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loading: (state) => {
      state.loading = true;
    },
    failed: (state, action) => {
      state.failed = action.payload;
      state.loading = false;
    },
    userLoaded: (state, action) => {
      state.user = action.payload;
      state.isAuth = true;
      state.loading = false;
    },
    userProfileLoaded: (state, action) => {
      state.profile = action.payload;
      state.loading = false;
    },
    userUpdated: (state, action) => {
      state.user = action.payload;
      state.loading = false;
    },
    userProfile: (state, action) => {
      state.profile = action.payload;
      state.loading = false;
    },
    userLogin: (state, action) => {
      state.user = action.payload.account;
      state.isAuth = true;
      state.loading = false;
    },
    userVerified: (state) => {
      state.loading = false;
    },
    userAdded: (state) => {
      state.loading = false;
    },
    userReset: (state) => {
      state.loading = false;
    },
    userLogout: (state) => {
      state.loading = false;
      state.isAuth = false;
      state.user = null;
    },
    loadController: (state, action) => {
      state.loading = false;
      state.controller =
        action.payload.results.length > 0 ? action.payload.results[0] : null;
    },
    userPasswordChanged: (state) => {
      state.loading = false;
    },
    userResourceLoaded: (state, action) => {
      let x: any = localStorage.getItem("resource");

      x = x ? JSON.parse(x) : x;
      state.loading = false;
      state.resources = action.payload.results;
      state.resource =
        action.payload.results.length > 0
          ? x
            ? checkIdInArray(action.payload.results, x.id)
              ? x
              : action.payload.results[0]
            : action.payload.results[0]
          : null;
    },
    reseourceSelect: (state, action) => {
      localStorage.setItem("resource", JSON.stringify(action.payload));
      state.resource = action.payload;
    },
  },
});

export const {
  loading,
  failed,
  userAdded,
  userLoaded,
  userLogin,
  userReset,
  loadController,
  userVerified,
  userLogout,
  userUpdated,
  reseourceSelect,
  userResourceLoaded,
  userPasswordChanged,
  userProfile,
  userProfileLoaded,
} = authSlice.actions;

export default authSlice.reducer;
