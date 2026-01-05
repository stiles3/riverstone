import { loadDocsFolderUrl, loadFolderFilesUrl } from "./apis";

import {
  failed,
  loading,
  docsFolderLoaded,
  folderFilesLoaded,
  folderAdded,
} from "./docSlice";
import Axios from "axios";

export const loadFolder = (company: any) => (dispatch: any) => {
  dispatch(loading());
  Axios.get(loadDocsFolderUrl + company, { withCredentials: true })
    .then((res) => {
      dispatch(docsFolderLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};

export const loadFiles =
  (folder: any, query = "") =>
  (dispatch: any) => {
    dispatch(loading());
    Axios.get(loadFolderFilesUrl + folder.id + query, { withCredentials: true })
      .then((res) => {
        dispatch(folderFilesLoaded(res.data));
        dispatch(folderAdded(folder));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };
