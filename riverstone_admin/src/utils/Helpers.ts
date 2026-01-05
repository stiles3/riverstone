export const sortWork = (data: any) => {
  let sort: any = {
    work: [],
    acc: [],
  };
  for (const item of data) {
    if (item.order_type.id === "1c133804-3264-43b2-a2c3-02a05c87c205") {
      sort = { ...sort, acc: [...sort.acc, item] };
    } else {
      sort = { ...sort, work: [...sort.work, item] };
    }
  }
  return sort;
};

export const filterVendorCheckin = (inputEvents: any) => {
  const formattedEvents = inputEvents.map((event: any) => {
    if (event.event_type === "f8f5e737-2aaf-4c38-a013-a14ec7cac01c") {
      return event;
    }
  });

  return formattedEvents;
};
export const formatEvents = (inputEvents: any) => {
  const formattedEvents = inputEvents.map((event: any) => {
    const formattedEvent = {
      title: event.title,
      start: new Date(event.start_time),
      end: new Date(event.end_time),
      status: event.status,
      id: event.ref,

      className: "fc-event-success",
      type: {
        value: "fc-event-success",
        label:
          event.event_type === "f8f5e737-2aaf-4c38-a013-a14ec7cac01c"
            ? "Vendor Check-in"
            : "Regular",
      },
      description: event.desc,
    };

    return formattedEvent;
  });

  return formattedEvents;
};

export const bytesToMB = (bytes: any) => {
  const megabytes = bytes / (1024 * 1024);
  return megabytes.toFixed(2); // Returns a string with 2 decimal places
};
export const formatCurrency = (amount: any, currency = "USD") => {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: currency,
  });
};

export const formatRelativeDate = (isoDateString: any) => {
  const now: any = new Date();
  const date: any = new Date(isoDateString);
  const diffInMilliseconds = now - date;

  if (diffInMilliseconds < 60000) {
    // Less than 1 minute
    return "now";
  } else if (diffInMilliseconds < 3600000) {
    // Less than 1 hour
    const minutes = Math.floor(diffInMilliseconds / 60000);
    return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  } else if (diffInMilliseconds < 86400000) {
    // Less than 1 day
    const hours = Math.floor(diffInMilliseconds / 3600000);
    return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  } else if (diffInMilliseconds < 2592000000) {
    // Less than 30 days
    const days = Math.floor(diffInMilliseconds / 86400000);
    return `${days} day${days === 1 ? "" : "s"} ago`;
  } else if (diffInMilliseconds < 31536000000) {
    // Less than 1 year
    const months = Math.floor(diffInMilliseconds / 2592000000);
    return `${months} month${months === 1 ? "" : "s"} ago`;
  } else {
    const years = Math.floor(diffInMilliseconds / 31536000000);
    return `${years} year${years === 1 ? "" : "s"} ago`;
  }
};

export const countUnreadNotifications = (notificationsArray: any) => {
  let unreadCount = 0;

  for (const notification of notificationsArray) {
    if (!notification.read) {
      unreadCount++;
    }
  }

  return unreadCount;
};
export const sortNotifications = (notificationsArray: any) => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const all = [];
  const newNotifications = [];
  const unreadNotifications = [];

  for (const notification of notificationsArray) {
    all.push(notification);

    const createdDate = new Date(notification.created);
    if (createdDate >= today) {
      newNotifications.push(notification);
    }

    if (!notification.read) {
      unreadNotifications.push(notification);
    }
  }

  return {
    all,
    new: newNotifications,
    unread: unreadNotifications,
  };
};

export const getAllIds = (notificationsArray: any) => {
  const ids = [];

  for (const notification of notificationsArray) {
    ids.push(notification.id);
  }

  return ids;
};

export const getPendingWorkOrder = (data: any) => {
  let count = 0;
  for (const item of data) {
    if (item.order_status.title !== "Completed") {
      count = count + 1;
    }
  }
  return count;
};
export const getPendingViolation = (data: any) => {
  let count = 0;
  for (const item of data) {
    if (item.status === "PENDING" || item.status === "UNPAID") {
      count = count + 1;
    }
  }
  return count;
};

export const getPendingInvoice = (data: any) => {
  let count = 0;
  for (const item of data) {
    if (item.status !== "APPROVED") {
      count = count + 1;
    }
  }
  return count;
};

export const getPendingEvents = (data: any) => {
  let count = 0;
  const currentDate = new Date();

  // Date to compare with (e.g., "2023-08-25T16:06:00Z")

  // Compare the two dates

  for (const item of data) {
    const dateToCompare = item.end_time;

    if (dateToCompare > currentDate) {
      count = count + 1;
    }
  }
  return count;
};

export const sortBill = (data: any) => {
  let paid: any = [];
  let unpaid: any = [];
  for (const item of data) {
    if (item.group.status === "PAID") {
      paid = [...paid, item];
    } else {
      unpaid = [...unpaid, item];
    }
  }
  return { paid, unpaid };
};
export function checkIdInArray(array: any, id: any) {
  return array.some((item: any) => item.id === id);
}

export const getDebt = (data: any) => {
  let amount = 0;
  for (const item of data) {
    amount = amount + item.amount;
  }
  return amount;
};

export const sortWorkOrder = (resData: any) => {
  let data: any = { all: [], pending: [] };
  for (const item of resData) {
    data = { ...data, all: [...data.all, item] };
    if (item.order_status.title === "Pending") {
      data = { ...data, pending: [...data.pending, item] };
    }
  }
  return data;
};
export const getDateRange = () => {
  var today = new Date(); // Get today's date

  // Yesterday's date
  var yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  // Date range of the current week (Sunday to Saturday)
  var currentWeekStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() - today.getDay()
  );
  var currentWeekEnd = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() + (6 - today.getDay())
  );

  // Date range of the last week
  var lastWeekStart = new Date(currentWeekStart);
  lastWeekStart.setDate(currentWeekStart.getDate() - 7);
  var lastWeekEnd = new Date(currentWeekEnd);
  lastWeekEnd.setDate(currentWeekEnd.getDate() - 7);

  // Date range of the current month
  var currentMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  var currentMonthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);

  // Date range of the last month
  var lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  var lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);

  // Format dates to YYYY-MM-DD
  var formatDate = function (date: any) {
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, "0");
    var day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  };

  // Return the date ranges as an object with formatted dates
  return {
    today: formatDate(today),
    yesterday: formatDate(yesterday),
    currentWeekStart: formatDate(currentWeekStart),
    currentWeekEnd: formatDate(currentWeekEnd),
    lastWeekStart: formatDate(lastWeekStart),
    lastWeekEnd: formatDate(lastWeekEnd),
    currentMonthStart: formatDate(currentMonthStart),
    currentMonthEnd: formatDate(currentMonthEnd),
    lastMonthStart: formatDate(lastMonthStart),
    lastMonthEnd: formatDate(lastMonthEnd),
  };
};

export const formatReport = (data: any) => {
  const result: any = {};

  for (let d of data) {
    const resourceName = d["resource__name"];
    let r = result[resourceName];
    const debt = d["status"] === "INTIATED" ? d["total_amount"] : 0;
    const paid = d["status"] === "PAID" ? d["total_amount"] : 0;
    const owner = d["resource__resourceowner__user__fullname"];
    if (!r) {
      const data = {
        total_paid: paid,
        total_debt: debt,
        owners: [owner],
      };
      result[resourceName] = data;
    } else {
      r["total_paid"] += paid;
      r["total_debt"] += debt;
      r["owners"] = [...r.owners].includes(owner)
        ? r.owners
        : [...r.owners, owner];
    }
  }
  return result;
};
function sortByResourceUnitNo(data: any) {
  // Use the Array.sort method to sort the array based on resource_unit_no
  data.sort((a: any, b: any) => {
    const unitNoA = parseInt(a.resource_unit_no, 10);
    const unitNoB = parseInt(b.resource_unit_no, 10);

    if (unitNoA < unitNoB) {
      return -1;
    }
    if (unitNoA > unitNoB) {
      return 1;
    }
    return 0;
  });

  return data;
}
export function sortByUnit(data: any) {
  // Use the Array.sort method to sort the array based on resource_unit_no
  data.sort((a: any, b: any) => {
    const unitNoA = parseInt(a.split(" ")[1], 10);
    const unitNoB = parseInt(b.split(" ")[1], 10);

    if (unitNoA < unitNoB) {
      return -1;
    }
    if (unitNoA > unitNoB) {
      return 1;
    }
    return 0;
  });

  return data;
}

export const formatAssocaitaionReport = (data: any) => {
  let filtereData = sortByResourceUnitNo(data);
  let sorted: any = [];
  for (const item of filtereData) {
    sorted = [
      ...sorted,
      {
        resource: item.resource,
        resource_unit_no: item.resource_unit_no,
        account_no: item.owners[0].account_number,
        owners_name: item.owners[0].fullname,
        owners_email: item.owners[0].email,
        total_outstanding: item.total_outstanding.toString(),
        total_bill_cumulative_count:
          item.total_bill_cumulative_count.toString(),
        total_billable: item.total_billable.toString(),
        total_billable_count: item.total_billable_count.toString(),
        total_workorder: item.total_workorder.toString(),
        total_workorder_count: item.total_workorder_count.toString(),
        total_violation: item.total_violation.toString(),
        total_violation_count: item.total_violation_count.toString(),
        total_session_bill: item.total_session_bill.toString(),
        total_session_bill_count: item.total_session_bill_count.toString(),
        total_payment: item.total_payment.toString(),
        total_payment_count: item.total_payment_count.toString(),
        total_wallet_payment: item.total_wallet_payment.toString(),
        total_wallet_payment_count: item.total_wallet_payment_count.toString(),
        resource_balance: item.resource_balance.toString(),
        user_balance: item.owners[0].balance.toString(),
        total_balance: (
          item.resource_balance + item.owners[0].balance
        ).toString(),
        final_debt: (
          item.total_payment +
          item.total_wallet_payment -
          item.total_bill_cumulative
        ).toString(),
      },
    ];
  }
  return sorted;
};

export const sortExportResult = (inputData: any) => {
  let sorted: any = [];
  for (const i of Object.keys(inputData)) {
    sorted = [
      ...sorted,
      {
        unit: i,
        owners: inputData[i].owners.join(","),
        total_paid: inputData[i].total_paid,
        total_debt: inputData[i].total_debt,
      },
    ];
  }

  return sorted;
};

export const formatUserWallet = (data: any) => {
  if (data) {
    let totalBalance = data[0].balance;
    let sorted: any = [
      {
        user: data[0].first_name,
        unit: data[0].account_number,
        amount: data[0].balance.toFixed(2),
        total: "-",
      },
    ];

    for (const item of data[0].resources) {
      sorted = [
        ...sorted,
        {
          user: data[0].first_name,
          unit: item.unit_no,
          amount: item.unit_bal.toFixed(2),
          total: "-",
        },
      ];
      totalBalance = totalBalance + item.unit_bal;
    }
    sorted = [
      ...sorted,
      {
        user: data[0].first_name,
        unit: "-",
        amount: "-",
        total: totalBalance.toFixed(2),
      },
    ];
    return sorted;
  }
};

export const sortWalletTrans = (data: any) => {
  let sorted: any = [];
  for (const item of data) {
    sorted = [
      ...sorted,
      {
        amount: item.amount ? item.amount : "0",
        total_amount: item.total_amount ? item.total_amount : "0",
        narration: item.narration,
        cr_amount: item.cr_bal ? item.cr_bal : "0",
        dr_amount: item.dr_bal ? item.dr_bal : "0",
        status: wallStat[item.status],
        fee_amount: item.fee ? item.fee : "0",
        created: item.created,
        ref: item.system_ref,
        wallet: item.wallet.split("-")[0],
        tx_type: txType[item.tx_type],
      },
    ];
  }
  return sorted;
};

export const sortPaymentTrans = (data: any) => {
  let sorted: any = [];
  for (const item of data) {
    sorted = [
      ...sorted,
      {
        ref: item.system_reference,
        narration: item.message,
        amount: item.amount,
        total_amount: item.total_amount,
        created: item.date_created,
        status: payStat[item.status],
        resident: item.user.account_number,
        vendor: item.vendor === "strp" ? "Stripe" : "Others",
      },
    ];
  }
  return sorted;
};

export const formatAccountRes = (data: any) => {
  let sorted: any = {
    [data.account_number]: {
      user: data.first_name,
      account_number: data.account_number,
      amount: data.balance.toFixed(2),
      key: data.account_number,
    },
  };
  for (const item of data.resources) {
    sorted = {
      ...sorted,
      [item.unit_no]: {
        user: data.first_name,
        account_number: data.account_number,
        unit: item.unit_no,
        amount: item.unit_bal.toFixed(2),
        key: item.unit_no,
        id: item.id,
      },
    };
  }
  return sorted;
};

let payStat: any = {
  pi: "Intent",
  ps: "Completed",
};
let wallStat: any = {
  P: "PROCESSING",
  PNG: "PENDING",
  S: "SUCCESS",
  F: "FAILED",
};

let txType: any = {
  l: "LOCK ",
  r: "REVERSE",

  l2r: "LOCK_2_REVERSE",
  l2w: "LOCK_2_WITHDRAW",

  t: "TRANSFER",

  d: "DEBIT",
  c: "CREDIT",
  w: "WITHDRAWAL",

  sw: "SYSTEM_WITHDRAWAL",
};
