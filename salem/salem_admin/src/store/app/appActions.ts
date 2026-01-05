import {
  loadDirectoryUrl,
  getAgingReportUrl,
  loadAgingUrl,
  getWalletBalanceUrl,
} from "./apis";
import {
  directoryLoaded,
  loading,
  failed,
  userSearch,
  reportLoaded,
  setReportRange,
  setReportRange2,
  agingLoaded,
  walletsLoaded,
  keySet,
} from "./appSlice";
import Axios from "axios";

export const loadDirectory =
  (company: any, query = "", url = loadDirectoryUrl + company + query) =>
  (dispatch: any) => {
    dispatch(loading());
    Axios.get(url, { withCredentials: true })
      .then((res) => {
        dispatch(directoryLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err));
      });
  };
export const getWalletBalance =
  (category: any, account_number: any) => (dispatch: any) => {
    dispatch(loading());
    let baseUrl = getWalletBalanceUrl;
    baseUrl = baseUrl.replace(":category", category);
    Axios.get(baseUrl + account_number, { withCredentials: true })
      .then((res) => {
        dispatch(walletsLoaded(res.data));
      })
      .catch((err: any) => {
        console.log(err);
        dispatch(failed(err));
      });
  };

export const loadAgingReport =
  (
    body: any,
    company: any,
    category: any,
    func = () => {},
    url = getAgingReportUrl
  ) =>
  (dispatch: any) => {
    let baseUrl = url;
    baseUrl = baseUrl.replace(":company", company);
    baseUrl = baseUrl.replace(":category", category);
    dispatch(loading());
    Axios.post(baseUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(reportLoaded(res.data));
        func();
      })
      .catch((err) => {
        dispatch(failed(err));
      });
  };
export const loadAging =
  (
    body: any,
    company: any,
    category: any,
    func = () => {},
    url = loadAgingUrl
  ) =>
  (dispatch: any) => {
    dispatch(loading());
    let baseUrl = url;
    baseUrl = baseUrl.replace(":company", company);
    baseUrl = baseUrl.replace(":category", category);
    Axios.post(baseUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(agingLoaded(res.data));
        func();
      })
      .catch((err) => {
        dispatch(failed(err));
      });
  };

export const searchUser =
  (company: any, search: any, url = loadDirectoryUrl + company) =>
  (dispatch: any) => {
    /*   let x = containsSubstringIgnoreCase(search, "unit")
      ? `?unit_no=${removeUnitAndWhiteSpace(search, "unit")}`
      : isStringNumeric(search)
      ? `?account_number=${search}`
      : `?email=${search}`;
    let y = containsSubstringIgnoreCase(search, "unit")
      ? "resource_id"
      : `account_number`; */
    dispatch(loading());
    Axios.get(url + `?account_number=${search}`, {
      withCredentials: true,
    })
      .then((res) => {
        dispatch(userSearch({ result: res.data, key: "account_number" }));
      })
      .catch((err) => {
        dispatch(failed(err));
      });
  };
export const setRangeReport = (data: any) => (dispatch: any) => {
  dispatch(setReportRange(data));
};

export const setRangeReport2 = (data: any) => (dispatch: any) => {
  dispatch(setReportRange2(data));
};
export const setKey = (data: any) => (dispatch: any) => {
  dispatch(keySet(data));
};
