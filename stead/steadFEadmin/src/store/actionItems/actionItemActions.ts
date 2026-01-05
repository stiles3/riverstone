import { loadActionItemLoadedUrl } from "./apis";

import { failed, loading, actionItemLoaded } from "./actionItemSlice";
import Axios from "axios";

export const loadActionItems =
  (
    resource: any,
    query = "",
    url = loadActionItemLoadedUrl + resource + query
  ) =>
  (dispatch: any) => {
    dispatch(loading());
    Axios.get(url, { withCredentials: true })
      .then((res) => {
        dispatch(actionItemLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };
