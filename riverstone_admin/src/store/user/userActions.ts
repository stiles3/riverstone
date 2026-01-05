import { addResidentUrl } from "./apis";

import { failed, loading, residentAdded } from "./userSlice";
import Axios from "axios";

export const addResident =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());

    Axios.post(addResidentUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(residentAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
