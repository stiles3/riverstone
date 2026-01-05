import { loadDirectoryUrl, getAgingReportUrl, loadAgingUrl } from "./apis";
import {
  directoryLoaded,
  loading,
  failed,
  userSearch,
  reportLoaded,
  setReportRange,
  setReportRange2,
  agingLoaded,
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

export const loadAgingReport =
  (body: any, func = () => {}, url = getAgingReportUrl) =>
  (dispatch: any) => {
    dispatch(loading());
    Axios.post(url, body, { withCredentials: true })
      .then((res) => {
        dispatch(reportLoaded(res.data));
        func();
      })
      .catch((err) => {
        dispatch(failed(err));
      });
  };
export const loadAging =
  (body: any, func = () => {}, url = loadAgingUrl) =>
  (dispatch: any) => {
    dispatch(loading());
    Axios.post(url, body, { withCredentials: true })
      .then((res) => {
        dispatch(agingLoaded(res.data));
        func();
      })
      .catch((err) => {
        dispatch(failed(err));
      });
  };
function isStringNumeric(inputString: any) {
  // Use a regular expression to match only numeric characters (0-9).
  var numericPattern = /^[0-9]+$/;
  return numericPattern.test(inputString);
}
function containsSubstringIgnoreCase(inputString: any, substring: any) {
  return inputString.toLowerCase().includes(substring.toLowerCase());
}
function removeUnitAndWhiteSpace(inputString: any, unit: any) {
  // Create a regular expression to match the unit with optional whitespace
  var regex = new RegExp(unit + "\\s*", "gi");

  // Replace matched units and whitespace with an empty string
  var resultString = inputString.toLowerCase().replace(regex, "");

  return resultString;
}
export const searchUser =
  (company: any, search: any, url = loadDirectoryUrl + company) =>
  (dispatch: any) => {
    let x = containsSubstringIgnoreCase(search, "unit")
      ? `?unit_no=${removeUnitAndWhiteSpace(search, "unit")}`
      : isStringNumeric(search)
      ? `?account_number=${search}`
      : `?email=${search}`;
    let y = containsSubstringIgnoreCase(search, "unit")
      ? "resource_id"
      : `account_number`;
    dispatch(loading());
    Axios.get(url + x, {
      withCredentials: true,
    })
      .then((res) => {
        dispatch(userSearch({ result: res.data, key: y }));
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
