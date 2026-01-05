import { loadDirectoryUrl } from "./apis";
import { directoryLoaded, loading, failed } from "./appSlice";
import Axios from "axios";

export const loadDirectory =
  (company: any, query = "", url = loadDirectoryUrl + company + query) =>
  (dispatch: any) => {
    dispatch(loading());
    Axios.get(url, { withCredentials: true })
      .then((res) => {
        dispatch(directoryLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err));
      });
  };
