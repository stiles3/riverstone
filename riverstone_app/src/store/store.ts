import {
  useDispatch,
  useSelector,
  useStore,
  TypedUseSelectorHook,
} from "react-redux";
import { Action, configureStore, ThunkAction } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { rootReducer } from "./root-reducer";

// Store setup
const devtool = import.meta.env.VITE_ENV === "DEV";

export const store = configureStore({
  reducer: rootReducer,
  devTools: devtool,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

// Correctly typed hooks

setupListeners(store.dispatch);

// Types
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
