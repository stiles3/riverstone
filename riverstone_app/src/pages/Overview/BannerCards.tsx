import { useSelector } from "react-redux";
import { createSearchParams, useNavigate } from "react-router-dom";
import { formatCurrency, getDebt } from "../../utils/Helpers";
import { useEffect, useState } from "react";

const BannerCards = () => {
  const navigate = useNavigate();
  const user = useSelector((state: any) => state.auth.user);
  const resources = useSelector((state: any) => state.auth.resources);
  const violations = useSelector((state: any) => state.violation.violations);
  const works = useSelector((state: any) => state.work.pendingWorks);
  const billables = useSelector((state: any) => state.bill.billables);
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
  return (
    <div className="relative">
      <div
        className="grid lg:flex gap-5  md:absolute z-40 -mt-28 scrollbar-thin"
        style={{
          overflowX: "scroll",
          width: "100%",
        }}
      >
        <div
          className="bg-[#F0ECF9] w-screen-sm cursor-pointer  text-[#2c404bb5] h-[219px] px-8 py-9 rounded-[9px] w-full  flex flex-col justify-between"
          style={{ boxShadow: "-1px 10px 15px -3px rgba(0,0,0,0.18)" }}
          onClick={() => {
            navigate("/payment");
          }}
        >
          <div className="flex justify-between">
            <p
              className="font-Inter text-base font-normal hover:text-secondary cursor-pointer"
              onClick={() => {
                navigate("/payment");
              }}
            >
              {" "}
              Debt
            </p>
            <img src="/debt.svg" />
          </div>
          <div>
            <span className="font-bold font-Inter text-3xl">
              {formatCurrency(getDebt(billables))}
            </span>
          </div>
        </div>
        <div
          className="bg-[#ECF4F9] cursor-pointer text-[#2C404B] h-[219px] px-8 py-9 rounded-[9px] w-full flex flex-col justify-between"
          style={{ boxShadow: "-1px 10px 15px -3px rgba(0,0,0,0.18)" }}
          onClick={() => {
            navigate({
              pathname: "/settings",
              search: createSearchParams({
                settings: "wallet",
              }).toString(),
            });
          }}
        >
          <div className="flex justify-between">
            <p
              className="font-Inter text-base font-normal hover:text-secondary cursor-pointer"
              onClick={() => {
                navigate({
                  pathname: "/settings",
                  search: createSearchParams({
                    settings: "wallet",
                  }).toString(),
                });
              }}
            >
              {" "}
              Wallet
            </p>
            <img
              src="/events.svg"
              className="cursor-pointer"
              onClick={() => {
                navigate({
                  pathname: "/settings",
                  search: createSearchParams({
                    settings: "wallet",
                  }).toString(),
                });
              }}
            />
          </div>
          <div>
            <span className="font-bold font-Inter text-3xl">
              {formatCurrency(wallet_balance)}
            </span>
          </div>
        </div>
        <div
          className="bg-[#C0FCC9] text-[#2C404B] h-[219px] px-8 py-9 cursor-pointer rounded-[9px] w-full flex flex-col justify-between"
          style={{ boxShadow: "-1px 10px 15px -3px rgba(0,0,0,0.18)" }}
          onClick={() => {
            navigate("/violations");
          }}
        >
          <div className="flex justify-between">
            <p
              className="font-Inter text-base font-normal hover:text-secondary cursor-pointer"
              onClick={() => {
                navigate("/violations");
              }}
            >
              Violations{" "}
            </p>
            <img
              src="/flag.svg"
              className="cursor-pointer"
              onClick={() => {
                navigate("/violations");
              }}
            />
          </div>
          <div>
            <span className="font-bold font-Inter text-3xl">
              {violations && violations.results.length}
            </span>
          </div>
        </div>
        <div
          className="bg-[#F7EACD] text-[#2C404B] h-[219px] cursor-pointer px-8 py-9 rounded-[9px] w-full flex flex-col justify-between"
          style={{ boxShadow: "-1px 10px 15px -3px rgba(0,0,0,0.18)" }}
          onClick={() => {
            navigate("/work_order");
          }}
        >
          <div className="flex justify-between">
            <p
              className="font-Inter text-base font-normal hover:text-secondary cursor-pointer"
              onClick={() => {
                navigate("/work_order");
              }}
            >
              Work orders
            </p>
            <img
              src="/settings.svg"
              className="cursor-pointer"
              onClick={() => {
                navigate("/work_order");
              }}
            />
          </div>
          <div>
            <span className="font-bold font-Inter text-3xl">{works}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default BannerCards;
