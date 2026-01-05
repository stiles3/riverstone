import { invoiceUrl, approveUrl } from "./apis";

import {
  failed,
  loading,
  invoiceAdded,
  invoiceLoaded,
  invoiceSelected,
  invoiceApproved,
} from "./invoiceSlice";
import Axios from "axios";

export const loadInvoices =
  (resource: any, query = "") =>
  (dispatch: any) => {
    dispatch(loading());
    Axios.get(invoiceUrl + resource + query, { withCredentials: true })
      .then((res) => {
        dispatch(invoiceLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };

export const addInvoice =
  (body: any, resource: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(invoiceUrl + resource, body, { withCredentials: true })
      .then((res) => {
        func(res.data);
        dispatch(invoiceAdded(res.data));
      })
      .catch((err) => {
        errFunc(err.response.data);
        dispatch(failed(err.response));
      });
  };
export const statusInvoice =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(approveUrl, body, { withCredentials: true })
      .then((res) => {
        func(res.data);
        dispatch(invoiceApproved(res.data));
      })
      .catch((err) => {
        errFunc(err.response.data);
        dispatch(failed(err.response));
      });
  };

export const selectInvoice = (body: any) => (dispatch: any) => {
  dispatch(invoiceSelected(body));
};
