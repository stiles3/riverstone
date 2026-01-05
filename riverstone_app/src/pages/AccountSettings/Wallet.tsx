import { Dispatch, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { formatCurrency } from "../../utils/Helpers";
import FundWallet from "./FundWallet";
import * as Actions from "../../store/actions";
import TableWithPagination from "../../components/TableWithPagination";
import { Button } from "../../components/Buttons";

const Wallet = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const [currHistory, setCurrHistory] = useState("user");
  const user = useSelector((state: any) => state.auth.user);
  const loading = useSelector((state: any) => state.bill.loading);
  const walletHistory = useSelector((state: any) => state.bill.walletHistory);
  const propertyHistory = useSelector(
    (state: any) => state.bill.propertyHistory
  );
  const resources = useSelector((state: any) => state.auth.resources);
  //const resources = useSelector((state: any) => state.auth.resources);
  const resource = useSelector((state: any) => state.auth.resource);
  const [show, setShow] = useState(true);
  const [wallet_balance, setWalletBalance] = useState(0);
  useEffect(() => {
    let x = 0;
    if (user) {
      x = user.balance;
    }
    if (resources.length > 0) {
      for (const res of resources) {
        x = x + res.unit_balance;
      }
    }

    setWalletBalance(x);
  }, [resources, user]);

  const headers = [
    { key: "narration", value: "Narration" },
    { key: "total_amount", value: "Total Amount" },
    { key: "tx_type", value: "Type" },
    { key: "created", value: "Issue Date" },
    { key: "status", value: "Status" },
  ];

  return (
    <>
      <FundWallet isOpen={isOpen} setIsOpen={setIsOpen} />
      <div className="flex justify-between">
        <div>
          <h3 className="text-[#2C404B] font-semibold">Wallet</h3>
          <div className=" flex gap-3 flex-col md:flex-row">
            {" "}
            <div
              className={` bg-gray-50 w-full my-1 p-4 rounded-lg  flex justify-between`}
              id="new"
              role="tabpanel"
              aria-labelledby="new-tab"
            >
              <div>
                {" "}
                <strong className="font-medium text-gray-800 dark:text-white">
                  {show ? formatCurrency(user.balance) : "*********"}
                </strong>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {resources.length > 1 ? user.account_number : wallet_balance}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold">
                  User balance
                </p>
              </div>
              <div className="flex text-sm gap-5 ml-10">
                <div
                  className="flex gap-3  items-center cursor-pointer"
                  onClick={() => {
                    setShow(!show);
                  }}
                >
                  <span>{show ? "Hide" : "Show"} </span>
                </div>
              </div>
            </div>
            {resources.length > 1 && (
              <div
                className={` bg-gray-50 w-full my-1 p-4 rounded-lg  flex justify-between`}
                id="new"
                role="tabpanel"
                aria-labelledby="new-tab"
              >
                <div>
                  {" "}
                  <strong className="font-medium text-gray-800 dark:text-white">
                    {show ? formatCurrency(resource.unit_balance) : "*********"}
                  </strong>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold">
                    Property balance
                  </p>
                </div>
                <div className="flex text-sm gap-5 ml-10">
                  <div
                    className="flex gap-3  items-center cursor-pointer"
                    onClick={() => {
                      setShow(!show);
                    }}
                  >
                    <span>{show ? "Hide" : "Show"} </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <Button
          loading={loading}
          className={"px-6 py-2 h-1/2 rounded text-sm text-white bg-[#000521] "}
          onClick={(e) => {
            e.preventDefault();
            setIsOpen(true);
          }}
        >
          Fund Wallet
        </Button>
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
                  currHistory === "user" && "active"
                }`}
                id="user-tab"
                data-tabs-target="#user"
                type="button"
                role="tab"
                aria-controls="user"
                aria-selected="false"
                onClick={(e: any) => {
                  e.preventDefault();
                  setCurrHistory("user");
                }}
              >
                User History({walletHistory ? walletHistory.results.length : 0})
              </button>
            </li>
            <li className="mr-2" role="presentation">
              <button
                className={`inline-block text-gray-500 hover:text-gray-600 hover:border-gray-300 rounded-t-lg py-4 px-4 text-sm font-medium text-center border-transparent border-b-2 dark:text-gray-400 dark:hover:text-gray-300 ${
                  currHistory === "property" && "active"
                }`}
                id="property-tab"
                data-tabs-target="#property"
                type="button"
                role="tab"
                aria-controls="property"
                aria-selected="false"
                onClick={(e: any) => {
                  e.preventDefault();
                  setCurrHistory("property");
                }}
              >
                Property History(
                {propertyHistory ? propertyHistory.results.length : 0})
              </button>
            </li>
          </ul>
        </div>
        <div id="myTabContent" className="grid grid-cols-1  gap-2">
          {" "}
          <div className="grid  gap-7">
            <TableWithPagination
              data={
                currHistory === "user"
                  ? walletHistory
                    ? walletHistory.results
                    : []
                  : propertyHistory
                  ? propertyHistory.results
                  : []
              }
              itemsPerPage={5}
              headers={headers}
              title={"Transactions"}
              loading={loading}
              prev={walletHistory && walletHistory.previous}
              next={walletHistory && walletHistory.next}
              nextAction={() => {
                dispatch(
                  Actions.loadWalletHistory(walletHistory && walletHistory.next)
                );
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadWalletHistory(
                    walletHistory && walletHistory.previous
                  )
                );
              }}
            />
          </div>
        </div>
      </div>

      <script src="https://unpkg.com/@themesberg/flowbite@1.2.0/dist/flowbite.bundle.js"></script>
    </>
  );
};
export default Wallet;
