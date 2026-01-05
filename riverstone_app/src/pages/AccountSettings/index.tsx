import { useEffect, useState } from "react";
import Container from "../../components/Container";

import Header from "../Overview/Header";

import Profile from "./Profile";
import Security from "./Security";
import Notifications from "./Notifications";
import { useSearchParams } from "react-router-dom";
import Wallet from "./Wallet";

const AccountSettings = () => {
  const [searchParams, setSearchParams]: any = useSearchParams();
  const [currPage, setCurrPage] = useState("profile");

  useEffect(() => {
    if (searchParams.get("settings")) {
      setCurrPage(searchParams.get("settings"));
    } else {
      setCurrPage("profile");
    }
  }, [searchParams]);
  const getCurrPage = () => {
    switch (currPage) {
      case "profile":
        return <Profile />;
      case "security":
        return <Security />;
      case "nots":
        return <Notifications />;
      case "wallet":
        return <Wallet />;
      default:
        <Profile />;
    }
  };
  return (
    <div>
      <Header
        title={"My Profile"}
        desc={
          "Manage your personal information, communication preferences, and contact details to stay connected with the community."
        }
        rightComponent={() => (
          <></>
          /*  <ButtonSmallOutlinePadSmall
            name="Make a request +"
            action={() => {
              setIsOpen(true);
            }}
          /> */
        )}
      ></Header>
      <div className="my-14">
        <Container>
          <div className="flex w-full">
            <div className="hidden w-2/12 lg:flex relative border-r-[1px] border-[#DADCE0]">
              <div className="flex flex-col gap-3 text-[#2C404B] text-sm">
                <span
                  className={`cursor-pointer ${
                    currPage === "profile" && "font-bold"
                  }`}
                  onClick={() => {
                    setCurrPage("profile");
                    setSearchParams({ settings: "profile" });
                  }}
                >
                  My Profile
                </span>
                <span
                  className={`cursor-pointer ${
                    currPage === "security" && "font-bold"
                  }`}
                  onClick={() => {
                    setCurrPage("security");
                    setSearchParams({ settings: "security" });
                  }}
                >
                  Security
                </span>
                <span
                  className={`cursor-pointer ${
                    currPage === "nots" && "font-bold"
                  }`}
                  onClick={() => {
                    setCurrPage("nots");
                    setSearchParams({ settings: "nots" });
                  }}
                >
                  Recent Notifications
                </span>
                <span
                  className={`cursor-pointer ${
                    currPage === "wallet" && "font-bold"
                  }`}
                  onClick={() => {
                    setCurrPage("wallet");
                    setSearchParams({ settings: "wallet" });
                  }}
                >
                  Wallet
                </span>
              </div>
            </div>
            <div className="w-full lg:w-10/12 px-2 lg:px-10">
              <div
                style={{
                  overflowX: "scroll",
                  width: "100%",
                }}
                className=" mb-6 text-sm font-medium text-center text-gray-500 border-b border-gray-200 dark:text-gray-400 dark:border-gray-700 block lg:hidden"
              >
                <ul className="flex  -mb-px">
                  <li className="mr-2">
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrPage("profile");
                      }}
                      className={
                        currPage === "profile"
                          ? "inline-block p-4 text-blue-600 border-b-2 border-blue-600 rounded-t-lg active dark:text-blue-500 dark:border-blue-500"
                          : "inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                      }
                    >
                      Profile
                    </a>
                  </li>
                  <li className="mr-2">
                    <a
                      href="#"
                      className={
                        currPage === "security"
                          ? "inline-block p-4 text-blue-600 border-b-2 border-blue-600 rounded-t-lg active dark:text-blue-500 dark:border-blue-500"
                          : "inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                      }
                      aria-current="page"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrPage("security");
                      }}
                    >
                      Security
                    </a>
                  </li>
                  <li className="mr-2">
                    <a
                      href="#"
                      className={
                        currPage === "nots"
                          ? "inline-block p-4 text-blue-600 border-b-2 border-blue-600 rounded-t-lg active dark:text-blue-500 dark:border-blue-500"
                          : "inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                      }
                      aria-current="page"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrPage("nots");
                      }}
                    >
                      Notifications
                    </a>
                  </li>
                  <li className="mr-2">
                    <a
                      href="#"
                      className={
                        currPage === "wallet"
                          ? "inline-block p-4 text-blue-600 border-b-2 border-blue-600 rounded-t-lg active dark:text-blue-500 dark:border-blue-500"
                          : "inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                      }
                      aria-current="page"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrPage("wallet");
                      }}
                    >
                      Wallet
                    </a>
                  </li>
                </ul>
              </div>
              {getCurrPage()}
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};
export default AccountSettings;
