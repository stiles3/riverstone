import { paymentIntentUrl } from "./apis";

import { failed, loading, paymentIntent } from "./paymentSlice";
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
