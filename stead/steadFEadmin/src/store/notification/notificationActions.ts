import { loadNotificationsUrl, readNotificationUrl } from "./apis";

import {
  failed,
  loading,
  notificationLoaded,
  notificationSelected,
  notificationRead,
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
