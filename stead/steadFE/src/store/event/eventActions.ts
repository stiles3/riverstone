import {
  loadEventsUrl,
  addEventGuestUrl,
  addEventsUrl,
  eventAttachmentsUrl,
  loadEventTypesUrl,
  loadVendorsUrl,
} from "./apis";

import {
  failed,
  loading,
  eventLoaded,
  eventGuestAdded,
  eventsAdded,
  eventsGuestLoaded,
  eventAttachAdded,
  eventAttachLoaded,
  eventTypesLoaded,
  vendorCheckinSelect,
  vendorsLoaded,
  vendorAdded,
  vendorSelect,
  vendorUpdated,
} from "./eventSlice";
import Axios from "axios";

export const loadEvents = (resource: any) => (dispatch: any) => {
  dispatch(loading());
  Axios.get(loadEventsUrl + resource, { withCredentials: true })
    .then((res) => {
      dispatch(eventLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};
export const loadVendors = (company: any) => (dispatch: any) => {
  dispatch(loading());
  Axios.get(loadVendorsUrl + company, { withCredentials: true })
    .then((res) => {
      dispatch(vendorsLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};
export const addVendor =
  (body: any, company: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(loadVendorsUrl + company, body, { withCredentials: true })
      .then((res) => {
        dispatch(vendorAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response);
      });
  };
export const editVendor =
  (body: any, company: any, vendor: any, func: any, errFunc: any) =>
  (dispatch: any) => {
    dispatch(loading());
    Axios.patch(loadVendorsUrl + company + "/" + vendor, body, {
      withCredentials: true,
    })
      .then((res) => {
        dispatch(vendorUpdated(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response);
      });
  };
export const selectVendorCheckin = (payload: any) => (dispatch: any) => {
  dispatch(vendorCheckinSelect(payload));
};
export const selectVendor = (payload: any) => (dispatch: any) => {
  dispatch(vendorSelect(payload));
};
export const loadEventTypes = () => (dispatch: any) => {
  dispatch(loading());
  Axios.get(loadEventTypesUrl, { withCredentials: true })
    .then((res) => {
      dispatch(eventTypesLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};
export const loadEventGuests = (event: any) => (dispatch: any) => {
  dispatch(loading());
  Axios.get(addEventGuestUrl + event, { withCredentials: true })
    .then((res) => {
      dispatch(eventsGuestLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};
export const loadEventAttaches = (event: any) => (dispatch: any) => {
  dispatch(loading());
  let baseUrl = eventAttachmentsUrl;
  baseUrl = baseUrl.replace(":events", event);
  Axios.get(baseUrl, { withCredentials: true })
    .then((res) => {
      dispatch(eventAttachLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};

export const addEvent =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(addEventsUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(eventsAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const addEventGuest =
  (body: any, event: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(addEventGuestUrl + event, body, { withCredentials: true })
      .then((res) => {
        dispatch(eventGuestAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };

export const addEventAttaches =
  (body: any, event: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    let baseUrl = eventAttachmentsUrl;
    baseUrl = baseUrl.replace(":events", event);
    Axios.post(baseUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(eventAttachAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
