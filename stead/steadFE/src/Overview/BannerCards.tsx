import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const BannerCards = () => {
  const navigate = useNavigate();
  const violations = useSelector((state: any) => state.violation.pending);
  const works = useSelector((state: any) => state.work.pendingWorks);
  const accs = useSelector((state: any) => state.work.pendingAcc);
  const invoices = useSelector((state: any) => state.invoice.pending);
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
          className="bg-[#ffedd4] w-screen-sm cursor-pointer  text-[#2c404bb5] h-[219px] px-8 py-9 rounded-[9px] w-full  flex flex-col justify-between"
          style={{ boxShadow: "-1px 10px 15px -3px rgba(0,0,0,0.18)" }}
          onClick={() => {
            navigate("/review/acc");
          }}
        >
          <div className="flex justify-between">
            <p
              className="font-Inter text-base font-normal hover:text-[#ffedd4] cursor-pointer"
              onClick={() => {
                navigate("/review/acc");
              }}
            >
              {" "}
              Accs
            </p>
            <img src="/debt.svg" />
          </div>
          <div>
            <span className="font-bold font-Inter text-3xl">{accs}</span>
          </div>
        </div>
        <div
          className="bg-[#ffedd4] cursor-pointer text-[#2C404B] h-[219px] px-8 py-9 rounded-[9px] w-full flex flex-col justify-between"
          style={{ boxShadow: "-1px 10px 15px -3px rgba(0,0,0,0.18)" }}
          onClick={() => {
            navigate({
              pathname: "/invoice",
            });
          }}
        >
          <div className="flex justify-between">
            <p
              className="font-Inter text-base font-normal hover:text-[#ffedd4] cursor-pointer"
              onClick={() => {
                navigate({
                  pathname: "/invoice",
                });
              }}
            >
              {" "}
              Invoice
            </p>
            <img
              src="/events.svg"
              className="cursor-pointer"
              onClick={() => {
                navigate({
                  pathname: "/invoice",
                });
              }}
            />
          </div>
          <div>
            <span className="font-bold font-Inter text-3xl">{invoices}</span>
          </div>
        </div>
        <div
          className="bg-[#ffedd4] text-[#2C404B] h-[219px] px-8 py-9 cursor-pointer rounded-[9px] w-full flex flex-col justify-between"
          style={{ boxShadow: "-1px 10px 15px -3px rgba(0,0,0,0.18)" }}
          onClick={() => {
            navigate("/review/violations");
          }}
        >
          <div className="flex justify-between">
            <p
              className="font-Inter text-base font-normal hover:text-[#ffedd4] cursor-pointer"
              onClick={() => {
                navigate("/review/violations");
              }}
            >
              Violations{" "}
            </p>
            <img
              src="/flag.svg"
              className="cursor-pointer"
              onClick={() => {
                navigate("/review/violations");
              }}
            />
          </div>
          <div>
            <span className="font-bold font-Inter text-3xl">{violations}</span>
          </div>
        </div>
        <div
          className="bg-[#ffedd4] text-[#2C404B] h-[219px] cursor-pointer px-8 py-9 rounded-[9px] w-full flex flex-col justify-between"
          style={{ boxShadow: "-1px 10px 15px -3px rgba(0,0,0,0.18)" }}
          onClick={() => {
            navigate("/review/workorder");
          }}
        >
          <div className="flex justify-between">
            <p
              className="font-Inter text-base font-normal hover:text-[#ffedd4] cursor-pointer"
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
                navigate("/review/workorder");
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
