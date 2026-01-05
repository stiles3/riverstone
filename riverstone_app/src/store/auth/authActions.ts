import {
  getUserUrl,
  loginUserUrl,
  logoutUserUrl,
  newUserUrl,
  resetUserUrl,
  verifyUserUrl,
  getUserResourceUrl,
  getControllerUrl,
  updateUserProfileUrl,
  changeUserPasswordUrl,
} from "./apis";

import {
  failed,
  loading,
  userAdded,
  userLoaded,
  userLogin,
  userReset,
  userVerified,
  userLogout,
  userResourceLoaded,
  loadController,
  reseourceSelect,
  userUpdated,
  userPasswordChanged,
  userProfile,
  userProfileLoaded,
} from "./authSlice";
import Axios from "axios";

export const loadUser = () => (dispatch: any) => {
  dispatch(loading());
  Axios.get(getUserUrl, { withCredentials: true })
    .then((res) => {
      dispatch(userLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};
export const loadUserProfile = () => (dispatch: any) => {
  dispatch(loading());
  Axios.get(updateUserProfileUrl, { withCredentials: true })
    .then((res) => {
      dispatch(userProfileLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};
export const loadUserResource = () => (dispatch: any) => {
  dispatch(loading());
  Axios.get(getUserResourceUrl, { withCredentials: true })
    .then((res) => {
      dispatch(userResourceLoaded(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));
    });
};
export const logoutUser = (func: any, errFunc: any) => (dispatch: any) => {
  dispatch(loading());
  Axios.get(logoutUserUrl, { withCredentials: true })
    .then((res) => {
      dispatch(userLogout(res.data));
      func();
    })
    .catch((err) => {
      dispatch(failed(err.response));
      errFunc();
    });
};
export const addUser =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(newUserUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(userAdded(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const updateUser =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.put(getUserUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(userUpdated(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const updateUserProfile =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.put(updateUserProfileUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(userProfile(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const loginUser =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(loginUserUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(userLogin(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const changeUserPassword =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.put(changeUserPasswordUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(userPasswordChanged(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const verifyUser =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(verifyUserUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(userVerified(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const resetUser =
  (body: any, func: any, errFunc: any) => (dispatch: any) => {
    dispatch(loading());
    Axios.post(resetUserUrl, body, { withCredentials: true })
      .then((res) => {
        dispatch(userReset(res.data));
        func(res.data);
      })
      .catch((err) => {
        dispatch(failed(err.response));
        errFunc(err.response.data);
      });
  };
export const getController = (id: any, cat: any) => (dispatch: any) => {
  dispatch(loading());
  let baseUrl = getControllerUrl;
  baseUrl = baseUrl.replace(":company_id", id);
  baseUrl = baseUrl.replace(":category_id", cat);
  Axios.get(baseUrl + "?owner=1", { withCredentials: true })
    .then((res) => {
      dispatch(loadController(res.data));
    })
    .catch((err) => {
      dispatch(failed(err.response));

      console.log(err);
    });
};
export const selectResource = (payload: any) => (dispatch: any) => {
  dispatch(reseourceSelect(payload));
};
export const getToken = () => {
  const token = localStorage.getItem("riverToken");
  return token;
};
