import { Dispatch, useEffect, useState } from "react";
import ChangePassword from "./ChangePassword";
import { useDispatch, useSelector } from "react-redux";
import {
  countUnreadNotifications,
  getAllIds,
  sortNotifications,
} from "../../utils/Helpers";
import eye from "../assets/eye.svg";
import * as Actions from "../../store/actions";
import Swal from "sweetalert2";
import Empty from "../../utils/Empty";

const Notifications = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const notifications = useSelector(
    (state: any) => state.notification.notifications
  );
  const loading = useSelector((state: any) => state.notification.loading);
  const resource = useSelector((state: any) => state.auth.resource);
  const [sortedNoti, setSortNoti] = useState<any>(null);
  const [curr, setCurr] = useState("all");

  useEffect(() => {
    if (notifications.length > 0) {
      setSortNoti(sortNotifications(notifications));
    }
  }, [notifications]);
  return (
    <>
      <ChangePassword isOpen={isOpen} setIsOpen={setIsOpen} />
      <div className="flex justify-between">
        <div>
          <h3 className="text-[#2C404B] font-semibold">Notification</h3>
          <p className="text-xs font-thin">
            You have {countUnreadNotifications(notifications)} unread
            notifications
          </p>
        </div>
        <button
          className={"px-6 py-2 rounded text-sm text-white bg-[#000521] "}
          onClick={(e) => {
            e.preventDefault();
            const body = getAllIds(notifications);
            dispatch(
              Actions.readNotifications({ notification_ids: body }, resource.id)
            );
          }}
        >
          {loading ? "Loading" : "Mark all as read"}
        </button>
      </div>

      <link
        rel="stylesheet"
        href="https://unpkg.com/@themesberg/flowbite@1.2.0/dist/flowbite.min.css"
      />

      <div className="px-2 py-10 mx-auto">
        <div className="border-b border-gray-200 dark:border-gray-700 mb-4">
          <ul
            className="flex flex-wrap -mb-px"
            id="myTab"
            data-tabs-toggle="#myTabContent"
            role="tablist"
          >
            <li className="mr-2" role="presentation">
              <button
                className={`inline-block text-gray-500 hover:text-gray-600 hover:border-gray-300 rounded-t-lg py-4 px-4 text-sm font-medium text-center border-transparent border-b-2 dark:text-gray-400 dark:hover:text-gray-300 ${
                  curr === "all" && "active"
                }`}
                onClick={() => {
                  setCurr("all");
                }}
                id="all-tab"
                data-tabs-target="#all"
                type="button"
                role="tab"
                aria-controls="all"
                aria-selected="false"
              >
                All({sortedNoti ? sortedNoti.all.length : 0})
              </button>
            </li>
            <li className="mr-2" role="presentation">
              <button
                className={`inline-block text-gray-500 hover:text-gray-600 hover:border-gray-300 rounded-t-lg py-4 px-4 text-sm font-medium text-center border-transparent border-b-2 dark:text-gray-400 dark:hover:text-gray-300 ${
                  curr === "new" && "active"
                }`}
                onClick={() => {
                  setCurr("new");
                }}
                id="new-tab"
                data-tabs-target="#new"
                type="button"
                role="tab"
                aria-controls="new"
                aria-selected="true"
              >
                New({sortedNoti ? sortedNoti.new.length : 0})
              </button>
            </li>
            <li className="mr-2" role="presentation">
              <button
                className={`inline-block text-gray-500 hover:text-gray-600 hover:border-gray-300 rounded-t-lg py-4 px-4 text-sm font-medium text-center border-transparent border-b-2 dark:text-gray-400 dark:hover:text-gray-300 ${
                  curr === "unread" && "active"
                }`}
                onClick={() => {
                  setCurr("unread");
                }}
                id="unread-tab"
                data-tabs-target="#unread"
                type="button"
                role="tab"
                aria-controls="unread"
                aria-selected="false"
              >
                Unread({sortedNoti ? sortedNoti.unread.length : 0})
              </button>
            </li>
          </ul>
        </div>
        <div
          id="myTabContent"
          className="grid grid-cols-1 md:grid-cols-2 gap-2"
        >
          {sortedNoti && sortedNoti[curr].length > 0 ? (
            sortedNoti[curr].map((nott: any, idx: any) => {
              return (
                <div
                  className={`${
                    nott.read
                      ? " bg-gray-50 "
                      : "bg-white border-gray-100 border-[1px] border-solid"
                  }my-1 p-4 rounded-lg  flex justify-between`}
                  id="new"
                  key={idx}
                  role="tabpanel"
                  aria-labelledby="new-tab"
                >
                  <div>
                    {" "}
                    <strong className="font-medium text-gray-800 dark:text-white">
                      {nott.title}
                    </strong>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                      {nott.content}
                    </p>
                  </div>
                  <div className="flex text-sm gap-5">
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        dispatch(Actions.selectNotification(nott));
                        dispatch(
                          Actions.readNotifications(
                            { notification_ids: [nott.id] },
                            resource.id
                          )
                        );
                        //  setIsOpen(true);
                        Swal.fire(nott.title, nott.content);
                      }}
                    >
                      <img src={eye} />
                      <span>View </span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <Empty />
          )}
        </div>
      </div>

      <script src="https://unpkg.com/@themesberg/flowbite@1.2.0/dist/flowbite.bundle.js"></script>
    </>
  );
};
export default Notifications;
