import {
  paymentIntentUrl,
  offlinePaymentUrl,
  loadPaymentTransactionUrl,
  loadWalletTransactionUrl,
} from "./apis";

import {
  failed,
  loading,
  paymentIntent,
  payOffline,
  paymentTransLoaded,
  walletTransLoaded,
} from "./paymentSlice";
import Axios from "axios";

export const intentPayment = (body: any) => (dispatch: any) => {
  dispatch(loading());

  Axios.post(paymentIntentUrl, body, { withCredentials: true })
    .then((res) => {
      dispatch(paymentIntent(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};

export const offlinePayment =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());

    Axios.post(offlinePaymentUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(payOffline(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };

export const loadPaymentTrans =
  (
    query: any,
    func: any,
    errFunc: any,
    url = loadPaymentTransactionUrl + query
  ) =>
  (dispatch: any) => {
    dispatch(loading());

    Axios.get(url, { withCredentials: true })
      .then((res) => {
        dispatch(paymentTransLoaded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };

export const loadWalletTrans =
  (
    query: any,
    func: any,
    errFunc: any,
    url = loadWalletTransactionUrl + query
  ) =>
  (dispatch: any) => {
    dispatch(loading());

    Axios.get(url, { withCredentials: true })
      .then((res) => {
        dispatch(walletTransLoaded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
