import {
  loadBillsUrl,
  cummulateBillUrl,
  paymentIntentUrl,
  confirmPaymentUrl,
  loadWalletHistoryUrl,
  walletIntentUrl,
  addBillUrl,
} from "./apis";

import {
  failed,
  loading,
  billLoaded,
  billSelected,
  billableLoaded,
  billableSelected,
  billCummulated,
  billIntent,
  billCompleted,
  historySet,
  walletHistory,
  walletIntent,
  resetWalletIntent,
  billAdded,
} from "./billSlice";
import Axios from "axios";

export const loadBills =
  (company: any, category: any, query = "", url = "") =>
  (dispatch: any) => {
    dispatch(loading());
    let baseUrl = loadBillsUrl;
    baseUrl = baseUrl.replace(":company_id", company);
    baseUrl = baseUrl.replace(":resource_category_id", category);

    Axios.get(url ? url : baseUrl + query, { withCredentials: true })
      .then((res) => {
        dispatch(billLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };
export const loadWalletHistory =
  (url = loadWalletHistoryUrl) =>
  (dispatch: any) => {
    dispatch(loading());
    Axios.get(url, { withCredentials: true })
      .then((res) => {
        dispatch(walletHistory(res.data));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };
export const intentWallet =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(walletIntentUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(walletIntent(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response);
      });
  };
export const loadBillables =
  (company: any, category: any, query = "") =>
  (dispatch: any) => {
    dispatch(loading());
    let baseUrl = loadBillsUrl;
    baseUrl = baseUrl.replace(":company_id", company);
    baseUrl = baseUrl.replace(":resource_category_id", category);

    Axios.get(baseUrl + query, { withCredentials: true })
      .then((res) => {
        dispatch(billableLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };
export const addBill =
  (company: any, resource: any, body: any, func: any, errFunc: any) =>
  (dispatch: any) => {
    dispatch(loading());
    let baseUrl = addBillUrl;
    baseUrl = baseUrl.replace(":company_id", company);
    baseUrl = baseUrl.replace(":resource_category_id", resource);

    Axios.post(baseUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(billAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const cummulateBill =
  (company: any, data: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    let baseUrl = cummulateBillUrl;
    baseUrl = baseUrl.replace(":company_id", company);

    Axios.post(baseUrl, data, { withCredentials: true })
      .then((res) => {
        dispatch(billCummulated(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response);
      });
  };
export const intentBill =
  (data: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());

    Axios.post(paymentIntentUrl, data, { withCredentials: true })
      .then((res) => {
        dispatch(billIntent(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response);
      });
  };
export const completeBill =
  (data: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());

    Axios.post(confirmPaymentUrl, data, { withCredentials: true })
      .then((res) => {
        dispatch(billCompleted(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response);
      });
  };

export const selectBill = (body: any) => (dispatch: any) => {
  dispatch(billSelected(body));
};

export const selectBillable = (body: any) => (dispatch: any) => {
  dispatch(billableSelected(body));
};

export const selectHistory = (body: any) => (dispatch: any) => {
  dispatch(historySet(body));
};

export const resetWalletIntentData = () => (dispatch: any) => {
  dispatch(resetWalletIntent());
};
