import {
  loadNotificationsUrl,
  readNotificationUrl,
  broadcastUrl,
} from "./apis";

import {
  failed,
  loading,
  notificationLoaded,
  notificationSelected,
  notificationRead,
  broadcastAdded,
  broadcastLoaded,
} from "./notificationSlice";
import Axios from "axios";

export const loadNotifications = (resource: any) => (dispatch: any) => {
  dispatch(loading());

  Axios.get(loadNotificationsUrl + resource, { withCredentials: true })
    .then((res) => {
      dispatch(notificationLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};
export const loadBroadCast =
  (controller: any, url = broadcastUrl + controller) =>
  (dispatch: any) => {
    dispatch(loading());

    Axios.get(url, { withCredentials: true })
      .then((res) => {
        dispatch(broadcastLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };
export const addBroadCast =
  (controller: any, body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());

    Axios.post(broadcastUrl + controller, body, { withCredentials: true })
      .then((res) => {
        dispatch(broadcastAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const readNotifications =
  (body: any, resource: any) => (dispatch: any) => {
    dispatch(loading());

    Axios.post(readNotificationUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(notificationRead(res.data));
        dispatch(loadNotifications(resource));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };

export const selectNotification = (body: any) => (dispatch: any) => {
  dispatch(notificationSelected(body));
};
