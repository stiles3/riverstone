import {
  loadDocsFolderUrl,
  loadFolderFilesUrl,
  addFilesUrl,
  addFolderUrl,
  editFilesUrl,
} from "./apis";

import {
  failed,
  loading,
  docsFolderLoaded,
  folderFilesLoaded,
  docsFolderAdded,
  folderFilesAdded,
  folderFilesEdited,
  fileSelected,
  folderFilesDeleted,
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
export const addFolder =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(addFolderUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(docsFolderAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const addFiles =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(addFilesUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(folderFilesAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const editFiles =
  (
    body: any,
    controller: any,
    folder: any,
    document: any,
    func: any,
    errFunc: any
  ) =>
  (dispatch: any) => {
    dispatch(loading());
    let baseUrl = editFilesUrl;
    baseUrl = baseUrl.replace(":controller_id", controller);
    baseUrl = baseUrl.replace(":folder_id", folder);
    baseUrl = baseUrl.replace(":document_id", document);
    Axios.patch(baseUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(folderFilesEdited(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const deleteFiles =
  (controller: any, folder: any, document: any, func: any, errFunc: any) =>
  (dispatch: any) => {
    dispatch(loading());
    let baseUrl = editFilesUrl;
    baseUrl = baseUrl.replace(":controller_id", controller);
    baseUrl = baseUrl.replace(":folder_id", folder);
    baseUrl = baseUrl.replace(":document_id", document);
    Axios.delete(baseUrl, { withCredentials: true })
      .then((res) => {
        dispatch(folderFilesDeleted(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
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

export const selectFile = (payload: any) => (dispatch: any) => {
  dispatch(fileSelected(payload));
};
