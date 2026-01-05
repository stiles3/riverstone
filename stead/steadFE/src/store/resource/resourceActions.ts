import { resourceOwnersUrl, resourcesUrl } from "./apis";

import {
  failed,
  loading,
  reseourceAdded,
  resourceLoaded,
  resourceSelected,
  resourceOwnersLoaded,
  resourceOwnersAdded,
} from "./resourceSlice";
import Axios from "axios";

export const loadResources =
  (
    company: any,
    url = resourcesUrl +
      company +
      "?filerby=all&company_id=79400bc8-1cc1-4ab9-96bf-8410357baac2&category_id=9d096ee7-e505-4111-82d4-a28b13c94408"
  ) =>
  (dispatch: any) => {
    dispatch(loading());

    Axios.get(url, { withCredentials: true })
      .then((res) => {
        dispatch(resourceLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };

export const addResource =
  (company: any, body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());

    Axios.post(resourcesUrl + company, body, { withCredentials: true })
      .then((res) => {
        dispatch(reseourceAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const loadResourceOwners =
  (resource: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());

    Axios.get(resourceOwnersUrl + resource, { withCredentials: true })
      .then((res) => {
        dispatch(resourceOwnersLoaded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const addResourceOwners =
  (resource: any, body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());

    Axios.post(resourceOwnersUrl + resource + "/new", body, {
      withCredentials: true,
    })
      .then((res) => {
        dispatch(resourceOwnersAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };

export const setResource = (body: any) => (dispatch: any) => {
  dispatch(resourceSelected(body));
};
