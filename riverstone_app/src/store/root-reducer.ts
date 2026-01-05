import { combineReducers } from "@reduxjs/toolkit";

import authSlice from "./auth/authSlice";
import appSlice from "./app/appSlice";
import workSlice from "./workorder/workSlice";
import eventSlice from "./event/eventSlice";
import docSlice from "./doc/docSlice";
import invoiceSlice from "./invoice/invoiceSlice";
import actionItemSlice from "./actionItems/actionItemSlice";
import violationSlice from "./violation/violationSlice";
import notificationSlice from "./notification/notificationSlice";
import billSlice from "./bill/billSlice";

export const rootReducer = combineReducers({
  app: appSlice,
  auth: authSlice,
  work: workSlice,
  event: eventSlice,
  doc: docSlice,
  bill: billSlice,
  invoice: invoiceSlice,
  notification: notificationSlice,
  action: actionItemSlice,
  violation: violationSlice,
});
