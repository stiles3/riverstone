import { useState, Dispatch, useEffect } from "react";
import Banner from "./MainBanner";
import { useDispatch, useSelector } from "react-redux";
import { createSearchParams, useNavigate } from "react-router-dom";
import ChangeProperty from "./ChangeProperty";
import * as Actions from "../../store/actions";
import { formatRelativeDate, sortNotifications } from "../../utils/Helpers";
import { BsHousesFill } from "react-icons/bs";
import { FiLogOut } from "react-icons/fi";
import { AiTwotoneBell } from "react-icons/ai";
import Empty from "../../utils/Empty";
// @ts-ignore
import Avatar from "react-user-avatar";

const MainHeader = ({ children, title, desc, rightComponent }: any) => {
  const navigate = useNavigate();
  const dispatch: Dispatch<any> = useDispatch();
  const user = useSelector((state: any) => state.auth.user);
  const profile = useSelector((state: any) => state.auth.profile);
  const controller = useSelector((state: any) => state.auth.controller);
  const notifications = useSelector(
    (state: any) => state.notification.notifications
  );

  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);

  const [show, setShow] = useState("");

  const [mobileShow, setMobileShow] = useState("");

  const toggleNavbar = () => {
    setShow(show === "mobile" ? "" : "mobile");
    setIsOpen(!isOpen);
  };
  const [sortedNoti, setSortNoti] = useState<any>(null);
  useEffect(() => {
    if (notifications.length > 0) {
      setSortNoti(sortNotifications(notifications));
    }
  }, [notifications]);

  return (
    <nav className="bg-primary w-full h-auto relative top-0 z-50">
      <ChangeProperty isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <div className="max-w-[86rem] mx-auto pt-[30px] px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <a
                href="/overview"
                className="text-[#F2F8FB] text-base font-bold font-Inter hover:text-secondary no-underline"
              >
                River Stone II Owners <br /> Association, Inc.
              </a>
            </div>
          </div>
          <div className="hidden lg:block">
            <ul className="ml-4 flex items-center relative">
              <li>
                {" "}
                <a
                  href="/overview"
                  className={
                    "px-2 py-2 rounded-md text-base font-[400] text-[#F2F8FB] hover:text-secondary no-underline"
                  }
                >
                  Dashboard
                </a>
              </li>
              {controller && (
                <li>
                  {" "}
                  <a
                    href="#"
                    onClick={() => {
                      setShow(show === "board" ? "" : "board");
                    }}
                    className=" py-2 px-[30px] rounded-md text-base font-[400] text-[#F2F8FB] hover:text-secondary no-underline"
                  >
                    Board
                  </a>
                  {show === "board" && (
                    <div className="absolute z-50 text-[#2C404B] text-sm gap-2 flex flex-col h-auto text-left bg-white border border-gray-300 mt-2 py-2 px-4 rounded-md">
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/review/violations");
                        }}
                      >
                        Violations review
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/review/acc");
                        }}
                      >
                        ACC review{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/invoice");
                        }}
                      >
                        Invoice approval{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/action_items");
                        }}
                      >
                        Action items
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/review/workorder");
                        }}
                      >
                        Work order overview{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/account_receivable");
                        }}
                      >
                        Account receivables{" "}
                      </span>

                      {/* <span>Aging report review</span> */}
                    </div>
                  )}
                </li>
              )}

              <li className="relative m-auto">
                {" "}
                <a
                  href="#"
                  onClick={() => {
                    setShow(show === "account" ? "" : "account");
                  }}
                  className=" py-2 px-[22.5px] rounded-md text-base font-[400] text-[#F2F8FB] hover:text-secondary no-underline"
                >
                  Activities
                </a>
                {show === "account" && (
                  <div className="absolute z-50 w-48 text-[#2C404B] text-sm gap-2 flex flex-col h-auto text-left bg-white border border-gray-300 mt-2 py-2 px-4 rounded-md">
                    <span
                      className="cursor-pointer hover:text-secondary"
                      onClick={() => {
                        navigate("/history");
                      }}
                    >
                      Transaction History{" "}
                    </span>
                    <span
                      className="cursor-pointer hover:text-secondary"
                      onClick={() => {
                        navigate({
                          pathname: "/settings",
                          search: createSearchParams({
                            settings: "profile",
                          }).toString(),
                        });
                      }}
                    >
                      My Profile{" "}
                    </span>
                    <span
                      className="cursor-pointer hover:text-secondary"
                      onClick={() => {
                        navigate("/events");
                      }}
                    >
                      Calendar{" "}
                    </span>
                    <span
                      className="cursor-pointer hover:text-secondary"
                      onClick={() => {
                        navigate("/directory");
                      }}
                    >
                      Directory{" "}
                    </span>
                    <span
                      className="cursor-pointer hover:text-secondary"
                      onClick={() => {
                        navigate("/docs");
                      }}
                    >
                      Documents{" "}
                    </span>

                    <span
                      className="cursor-pointer hover:text-secondary"
                      onClick={() => {
                        navigate("/acc_request");
                      }}
                    >
                      ACC Requests{" "}
                    </span>
                    <span
                      className="cursor-pointer hover:text-secondary"
                      onClick={() => {
                        navigate("/violations");
                      }}
                    >
                      Violations
                    </span>
                    <span
                      className="cursor-pointer hover:text-secondary"
                      onClick={() => {
                        navigate("/vendor");
                      }}
                    >
                      Vendor Check-in
                    </span>
                    <span
                      className="cursor-pointer hover:text-secondary"
                      onClick={() => {
                        navigate("/work_order");
                      }}
                    >
                      Work Orders
                    </span>
                    <span
                      className="cursor-pointer hover:text-secondary"
                      onClick={() => {
                        navigate("/vendors");
                      }}
                    >
                      Vendors
                    </span>
                  </div>
                )}
              </li>
              <li>
                <a
                  href="/payment"
                  className=" py-2 px-[22.5px] rounded-md text-base font-[400] text-[#F2F8FB] hover:text-secondary no-underline"
                >
                  Payments
                </a>
              </li>
              <li>
                <a
                  href="/settings?settings=wallet"
                  className=" py-2 px-[22.5px] rounded-md text-base font-[400] text-[#F2F8FB] hover:text-secondary no-underline"
                >
                  Wallet
                </a>
              </li>
              <li>
                <a
                  href="/vendors"
                  className=" py-2 px-[22.5px] rounded-md text-base font-[400] text-[#F2F8FB] hover:text-secondary no-underline"
                >
                  Market Place
                </a>
              </li>
            </ul>
          </div>
          <div className="hidden lg:block">
            <div className="flex gap-[14px] items-center ">
              <div
                className="hidden xl:flex relative  flex-col items-center justify-center  cursor-pointer"
                onClick={() => {
                  setShow(show === "noti" ? "" : "noti");
                }}
              >
                <img
                  width={30}
                  src={
                    sortedNoti && sortedNoti.new.length > 0
                      ? "/alarm_noticed.svg"
                      : "/alarm_unnoticed.svg"
                  }
                />
                <span className="text-white">Notifications</span>
                {show === "noti" && (
                  <div
                    className="absolute top-0 mt-14 w-96 z-50  text-[#2C404B] text-sm flex flex-col h-auto text-left bg-white border border-gray-300   rounded-md"
                    //style={{ margin: "inherit" }}
                  >
                    <div className="bg-[#D7E9F3]  rounded-md  flex flex-col px-4 py-2">
                      {" "}
                      <h5 className="font-bold text-lg">Notifications</h5>
                    </div>
                    <div className="px-4 py-3 flex flex-col overflow-y-auto max-h-[350px]">
                      {sortedNoti && sortedNoti.new.length > 0 ? (
                        sortedNoti.new.map((noti: any, idx: any) => {
                          return (
                            <>
                              {" "}
                              <div className="flex justify-between" key={idx}>
                                <div>
                                  <span className="cursor-pointer text-base font-semibold hover:text-secondary">
                                    {noti.title}
                                  </span>
                                  <p>{noti.content}</p>
                                </div>
                                <div>
                                  <span>
                                    {formatRelativeDate(noti.created)}
                                  </span>
                                </div>
                              </div>
                              <hr className="py-1" />
                            </>
                          );
                        })
                      ) : (
                        <Empty />
                      )}
                    </div>
                    {sortedNoti && sortedNoti.new.length > 0 && (
                      <div
                        className="py-4 flex justify-center cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate({
                            pathname: "/settings",
                            search: createSearchParams({
                              settings: "nots",
                            }).toString(),
                          });
                        }}
                      >
                        See more
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div
                className="flex ml-9  bg-secondary px-5 py-3 shadow-inner rounded-xl  cursor-pointer items-center  pb-2"
                onClick={() => {
                  setShow(show === "profile" ? "" : "profile");
                }}
              >
                <div>
                  <Avatar
                    size="50"
                    name={user.fullname ? user.fullname : "N/A"}
                    src={profile?.display_picture}
                  />
                </div>
                <div className="mx-5 text-[#000521] text-end relative">
                  <h5 className="font-bold text-lg ">
                    {user && user.fullname
                      ? user.fullname
                      : user.account_number}
                  </h5>
                  <span className="font-medium text-base w-40 overflow-hidden overflow-ellipsis">
                    View Profile
                  </span>
                </div>
                {show === "profile" && (
                  <div
                    className="absolute  top-10 mt-14 w-64 z-50 text-[#2C404B] text-sm flex flex-col h-auto text-left bg-white border border-gray-300   rounded-md"
                    //style={{ margin: "inherit" }}
                  >
                    <div className="bg-[#D7E9F3] rounded-md h-auto flex flex-col px-4 py-4">
                      {" "}
                      <h5 className="font-medium text-base">
                        {user && user.fullname}
                      </h5>
                      <span className="font-normal text-base w-40 overflow-hidden overflow-ellipsis">
                        {user && user.account_number}
                      </span>
                    </div>
                    <div className="px-4 py-3 flex flex-col gap-4 ">
                      {" "}
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate({
                            pathname: "/settings",
                            search: createSearchParams({
                              settings: "security",
                            }).toString(),
                          });
                        }}
                      >
                        Account Settings{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate({
                            pathname: "/settings",
                            search: createSearchParams({
                              settings: "nots",
                            }).toString(),
                          });
                        }}
                      >
                        Notifications{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          setIsOpen2(true);
                        }}
                      >
                        View Properties{" "}
                      </span>
                      <hr />
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          dispatch(
                            Actions.logoutUser(
                              () => {
                                navigate("/login");
                              },
                              () => {}
                            )
                          );
                        }}
                      >
                        Logout{" "}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="-mr-2 flex lg:hidden relative">
            <button
              type="button"
              onClick={toggleNavbar}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:bg-gray-700 focus:text-white transition duration-150 ease-in-out"
              aria-label="Toggle menu"
            >
              <svg
                className={`h-6 w-6 ${isOpen ? "hidden" : "block"}`}
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <svg
                className={`h-6 w-6 ${isOpen ? "block" : "hidden"}`}
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            {show === "mobile" && (
              <div
                className="absolute -ml-56 mt-14 w-64 z-50 text-[#2C404B] text-sm flex flex-col h-auto text-left bg-white border border-gray-300   rounded-md"
                //style={{ margin: "inherit" }}
              >
                <div className="flex justify-between px-2 py-2">
                  <div
                    className="cursor-pointer hover:text-secondary"
                    onClick={(e: any) => {
                      e.preventDefault();
                      navigate({
                        pathname: "/settings",
                        search: createSearchParams({
                          settings: "nots",
                        }).toString(),
                      });
                    }}
                  >
                    {sortedNoti && sortedNoti.new.length > 0 ? (
                      "/alarm_noticed.svg"
                    ) : (
                      <AiTwotoneBell size={30} />
                    )}{" "}
                  </div>
                  <div
                    className="cursor-pointer hover:text-secondary "
                    onClick={() => {
                      setIsOpen2(true);
                      setShow("");
                      setIsOpen(false);
                    }}
                  >
                    <BsHousesFill size={30} />
                  </div>
                  <div
                    className="cursor-pointer hover:text-secondary text-red-700 text-base"
                    onClick={() => {
                      dispatch(
                        Actions.logoutUser(
                          () => {
                            navigate("/login");
                          },
                          () => {}
                        )
                      );
                    }}
                  >
                    <FiLogOut size={30} />
                  </div>
                </div>
                <hr />
                <div className="px-4 py-3 flex flex-col gap-4 ">
                  {" "}
                  <span
                    className="cursor-pointer hover:text-secondary font-bold"
                    onClick={() => {
                      navigate({
                        pathname: "/overview",
                      });
                    }}
                  >
                    Dashboard
                  </span>
                  <hr />
                </div>
                <div className="px-4 py-3 flex flex-col gap-4 ">
                  {controller && (
                    <span
                      className="font-bold cursor-pointer"
                      onClick={() => {
                        setMobileShow("board");
                      }}
                    >
                      Board
                    </span>
                  )}{" "}
                  {mobileShow === "board" && (
                    <>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/review/violations");
                        }}
                      >
                        Violations review
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/review/acc");
                        }}
                      >
                        ACC review{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/invoice");
                        }}
                      >
                        Invoice approval{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/action_items");
                        }}
                      >
                        Action items
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/review/workorder");
                        }}
                      >
                        Work order overview{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/account_receivable");
                        }}
                      >
                        Account receivables{" "}
                      </span>
                    </>
                  )}
                  <hr />
                </div>
                <div className="px-4 py-3 flex flex-col gap-4 ">
                  <span
                    className="font-bold cursor-pointer"
                    onClick={() => {
                      setMobileShow("accounts");
                    }}
                  >
                    Activities
                  </span>{" "}
                  {mobileShow === "accounts" && (
                    <>
                      {" "}
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/history");
                        }}
                      >
                        Transaction History{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate({
                            pathname: "/settings",
                            search: createSearchParams({
                              settings: "profile",
                            }).toString(),
                          });
                        }}
                      >
                        My Profile{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/events");
                        }}
                      >
                        Calendar{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/directory");
                        }}
                      >
                        Directory{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/docs");
                        }}
                      >
                        Documents{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/acc_request");
                        }}
                      >
                        ACC Requests{" "}
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/violations");
                        }}
                      >
                        Violations
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/vendor");
                        }}
                      >
                        Vendor Check-in
                      </span>
                      <span
                        className="cursor-pointer hover:text-secondary"
                        onClick={() => {
                          navigate("/work_order");
                        }}
                      >
                        Work Orders
                      </span>
                    </>
                  )}
                  <hr />
                </div>
                <div className="px-4 py-3 flex flex-col gap-4 ">
                  {" "}
                  <span
                    className="cursor-pointer hover:text-secondary font-bold"
                    onClick={() => {
                      navigate({
                        pathname: "/payment",
                      });
                    }}
                  >
                    Payment
                  </span>
                  <hr />
                </div>
                <div className="px-4 py-3 flex flex-col gap-4 ">
                  {" "}
                  <span
                    className="cursor-pointer hover:text-secondary font-bold"
                    onClick={() => {
                      navigate({
                        pathname: "/vendors",
                      });
                    }}
                  >
                    Market Place
                  </span>
                  <hr />
                </div>
              </div>
            )}
          </div>
        </div>
        <Banner title={title} desc={desc} rightComponent={rightComponent} />
        {children}
      </div>
    </nav>
  );
};

export default MainHeader;
