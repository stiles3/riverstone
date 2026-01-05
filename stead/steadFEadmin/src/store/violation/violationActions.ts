import {
  loadViolationUrl,
  addVIolationUrl,
  violationAttachmentUrl,
  loadViolationAttachesUrl,
} from "./apis";

import {
  failed,
  loading,
  violationsLoaded,
  violationsAdded,
  attachesAdded,
  violationAttachesLoaded,
  violationSelected,
  boardVioLoaded,
} from "./violationSlice";
import Axios from "axios";

export const loadViolation =
  (resource: any, search = "", url = loadViolationUrl + resource) =>
  (dispatch: any) => {
    dispatch(loading());
    Axios.get(url + search, { withCredentials: true })
      .then((res) => {
        dispatch(violationsLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };
export const loadBoardViolation =
  (
    resource: any,
    controller: any,
    search = "",
    url = loadViolationUrl + resource + "?controller_id=" + controller
  ) =>
  (dispatch: any) => {
    dispatch(loading());
    Axios.get(url + search, { withCredentials: true })
      .then((res) => {
        dispatch(boardVioLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };

export const addViolation =
  (body: any, resource: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(addVIolationUrl + resource, body, { withCredentials: true })
      .then((res) => {
        func(res.data);
        dispatch(violationsAdded(res.data));
      })
      .catch((err) => {
        errFunc(err.response.data);
        dispatch(failed(err.response));
      });
  };
export const addViolationAttaches =
  (body: any, violation_id: any, func: any, errFunc: any) =>
  (dispatch: any) => {
    dispatch(loading());
    let baseUrl = violationAttachmentUrl;
    baseUrl = baseUrl.replace(":violation_id", violation_id);
    Axios.post(baseUrl, body, { withCredentials: true })
      .then((res) => {
        func(res.data);
        dispatch(attachesAdded(res.data));
      })
      .catch((err) => {
        errFunc(err.response.data);
        dispatch(failed(err.response));
      });
  };

export const loadViolationAttaches = (violation_id: any) => (dispatch: any) => {
  dispatch(loading());
  let baseUrl = loadViolationAttachesUrl;
  baseUrl = baseUrl.replace(":violation_id", violation_id);
  Axios.get(baseUrl, { withCredentials: true })
    .then((res) => {
      dispatch(violationAttachesLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};
export const selectViolation = (body: any) => (dispatch: any) => {
  dispatch(violationSelected(body));
};
