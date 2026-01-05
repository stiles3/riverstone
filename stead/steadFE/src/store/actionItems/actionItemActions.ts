import { loadActionItemLoadedUrl, editActionItemUrl } from "./apis";

import {
  failed,
  loading,
  actionItemLoaded,
  actionAdded,
  actionItemCatLoaded,
  actionSelected,
  actionUpdated,
} from "./actionItemSlice";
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

export const addActionItems =
  (controller: any, body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(loadActionItemLoadedUrl + controller, body, {
      withCredentials: true,
    })
      .then((res) => {
        dispatch(actionAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response);
      });
  };

export const updatedActionItems =
  (controller: any, action: any, body: any, func: any, errFunc: any) =>
  (dispatch: any) => {
    dispatch(loading());
    let baseUrl = editActionItemUrl;
    baseUrl = baseUrl.replace(":controller_id", controller);
    baseUrl = baseUrl.replace(":actionitem_id", action);
    Axios.patch(baseUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(actionUpdated(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response);
      });
  };

export const loadActionItemCats = (controller: any) => (dispatch: any) => {
  dispatch(loading());
  Axios.get(loadActionItemLoadedUrl + "categories/" + controller, {
    withCredentials: true,
  })
    .then((res) => {
      dispatch(actionItemCatLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};

export const selectAction = (payload: any) => (dispatch: any) => {
  dispatch(actionSelected(payload));
};
