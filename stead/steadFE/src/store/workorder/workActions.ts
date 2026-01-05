import {
  loadWorkStatusUrl,
  loadWorkTypeUrl,
  addWorkOrderUrl,
  addWorkAttachesUrl,
  addWorkCommentUrl,
  updateWorkOrderUrl,
} from "./apis";

import {
  failed,
  loading,
  statusLoaded,
  typesLoaded,
  workOrderAdded,
  workOrderAttachment,
  workLoaded,
  workSelect,
  workAttachmentsLoaded,
  workCommentsLoaded,
  workOrderComment,
  accAdded,
  accLoaded,
  accSelect,
  boardAccLoaded,
  boardWorkLoaded,
  workOrderUpdated,
  accUpdated,
} from "./workSlice";
import Axios from "axios";

export const loadWorkStatus = (id: any) => (dispatch: any) => {
  dispatch(loading());
  let baseUrl = loadWorkStatusUrl;
  baseUrl = baseUrl.replace(":company_id", id);
  Axios.get(baseUrl, { withCredentials: true })
    .then((res) => {
      dispatch(statusLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};
export const loadWorkAttaches = (id: any, work: any) => (dispatch: any) => {
  dispatch(loading());
  let baseUrl = addWorkAttachesUrl;
  baseUrl = baseUrl.replace(":company_id", id);
  baseUrl = baseUrl.replace(":work_order_id", work);
  Axios.get(baseUrl, { withCredentials: true })
    .then((res) => {
      dispatch(workAttachmentsLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};
export const loadWorkComments = (id: any, work: any) => (dispatch: any) => {
  dispatch(loading());
  let baseUrl = addWorkCommentUrl;
  baseUrl = baseUrl.replace(":company_id", id);
  baseUrl = baseUrl.replace(":work_order_id", work);
  Axios.get(baseUrl, { withCredentials: true })
    .then((res) => {
      dispatch(workCommentsLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};
export const loadWorkOrders =
  (id: any, query = "", url = addWorkOrderUrl + id + query) =>
  (dispatch: any) => {
    dispatch(loading());

    Axios.get(url, { withCredentials: true })
      .then((res) => {
        dispatch(workLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };
export const loadBoardWorkOrders =
  (id: any, query = "", url = addWorkOrderUrl + id + query) =>
  (dispatch: any) => {
    dispatch(loading());

    Axios.get(url, { withCredentials: true })
      .then((res) => {
        dispatch(boardWorkLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };
export const loadAccOrders =
  (id: any, query = "", url = addWorkOrderUrl + id + query) =>
  (dispatch: any) => {
    dispatch(loading());
    Axios.get(url, { withCredentials: true })
      .then((res) => {
        dispatch(accLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };
export const loadBoardAccOrders =
  (id: any, query = "", url = addWorkOrderUrl + id + query) =>
  (dispatch: any) => {
    dispatch(loading());
    Axios.get(url, { withCredentials: true })
      .then((res) => {
        dispatch(boardAccLoaded(res.data));
      })
      .catch((err) => {
        dispatch(failed(err.response));
      });
  };
export const selectWorkOrders = (payload: any) => (dispatch: any) => {
  dispatch(workSelect(payload));
};
export const selectAcc = (payload: any) => (dispatch: any) => {
  dispatch(accSelect(payload));
};
export const loadWorkType = (id: any) => (dispatch: any) => {
  dispatch(loading());
  let baseUrl = loadWorkTypeUrl;
  baseUrl = baseUrl.replace(":company_id", id);
  Axios.get(baseUrl, { withCredentials: true })
    .then((res) => {
      dispatch(typesLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};
export const addWorkOrder =
  (payload: any, id: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(addWorkOrderUrl + id, payload, { withCredentials: true })
      .then((res) => {
        dispatch(workOrderAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const editWorkOrder =
  (payload: any, company: any, work: any, func: any, errFunc: any) =>
  (dispatch: any) => {
    dispatch(loading());
    let baseUrl = updateWorkOrderUrl;
    baseUrl = baseUrl.replace(":company_id", company);
    baseUrl = baseUrl.replace(":work_order_id", work);
    Axios.patch(baseUrl, payload, { withCredentials: true })
      .then((res) => {
        dispatch(workOrderUpdated(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const editAcc =
  (payload: any, company: any, work: any, func: any, errFunc: any) =>
  (dispatch: any) => {
    dispatch(loading());
    let baseUrl = updateWorkOrderUrl;
    baseUrl = baseUrl.replace(":company_id", company);
    baseUrl = baseUrl.replace(":work_order_id", work);
    Axios.patch(baseUrl, payload, { withCredentials: true })
      .then((res) => {
        dispatch(accUpdated(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const addAcc =
  (payload: any, id: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(addWorkOrderUrl + id, payload, { withCredentials: true })
      .then((res) => {
        dispatch(accAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const addWorkComment =
  (payload: any, id: any, work: any, func: any, errFunc: any) =>
  (dispatch: any) => {
    dispatch(loading());
    let baseUrl = addWorkCommentUrl;
    baseUrl = baseUrl.replace(":company_id", id);
    baseUrl = baseUrl.replace(":work_order_id", work);
    Axios.post(baseUrl, payload, { withCredentials: true })
      .then((res) => {
        dispatch(workOrderComment(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const addWorkAttach =
  (payload: any, id: any, work: any, func: any, errFunc: any) =>
  (dispatch: any) => {
    dispatch(loading());
    let baseUrl = addWorkAttachesUrl;
    baseUrl = baseUrl.replace(":company_id", id);
    baseUrl = baseUrl.replace(":work_order_id", work);
    Axios.post(baseUrl, payload, { withCredentials: true })
      .then((res) => {
        dispatch(workOrderAttachment(res.data));
        func();
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc();
      });
  };
