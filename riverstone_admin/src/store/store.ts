import authSlice from "./auth/authSlice";

import { configureStore } from "@reduxjs/toolkit";
import workSlice from "./workorder/workSlice";
import violationSlice from "./violation/violationSlice";
import actionItemSlice from "./actionItems/actionItemSlice";
import eventSlice from "./event/eventSlice";
import docSlice from "./doc/docSlice";
import appSlice from "./app/appSlice";
import invoiceSlice from "./invoice/invoiceSlice";
import billSlice from "./bill/billSlice";
import userSlice from "./user/userSlice";
import notificationSlice from "./notification/notificationSlice";
import paymentSlice from "./payment/paymentSlice";
import resourceSlice from "./resource/resourceSlice";

const store = configureStore({
  reducer: {
    app: appSlice,
    auth: authSlice,
    work: workSlice,
    event: eventSlice,
    doc: docSlice,
    bill: billSlice,
    invoice: invoiceSlice,
    payment: paymentSlice,
    notification: notificationSlice,
    action: actionItemSlice,
    violation: violationSlice,
    resource: resourceSlice,
    user: userSlice,
  },
});

export default store;
