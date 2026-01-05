import { paymentIntentUrl, offlinePaymentUrl } from "./apis";

import { failed, loading, paymentIntent, payOffline } from "./paymentSlice";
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
