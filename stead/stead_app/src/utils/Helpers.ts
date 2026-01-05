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
export const formatCurrency = (amount: any, currency = "NGN") => {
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
  array.some((item: any) => {
    if (item.id === id) {
      console.log(item);
      return item;
    }
  });

  return array.some((item: any) => item.id === id);
}
export function checkIdInArray2(array: any, payload: any) {
  let x = payload;
  array.some((item: any) => {
    console.log(item, payload);

    x = item;
  });
  return x;
}
export const getDebt = (data: any) => {
  let amount = 0;
  for (const item of data) {
    amount = amount + item.amount;
  }
  return amount;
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
