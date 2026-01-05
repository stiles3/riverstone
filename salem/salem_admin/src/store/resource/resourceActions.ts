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
    category: any,
    url = resourcesUrl +
      company +
      `?filerby=all&company_id=${company}&category_id=${category}`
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
  (resource: any, company: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    let baseUrl = resourceOwnersUrl;
    baseUrl = baseUrl.replace(":company", company);
    Axios.get(baseUrl + resource, { withCredentials: true })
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
  (resource: any, company: any, body: any, func: any, errFunc: any) =>
  (dispatch: any) => {
    dispatch(loading());
    let baseUrl = resourceOwnersUrl;
    baseUrl = baseUrl.replace(":company", company);
    Axios.post(baseUrl + resource + "/new", body, {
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
