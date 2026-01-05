import { useState } from "react";
import ChangePassword from "./ChangePassword";

const Security = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ChangePassword isOpen={isOpen} setIsOpen={setIsOpen} />
      <h3 className="text-[#2C404B] font-semibold">Security</h3>
      {/*   <div className="border-[#DADCE0] border-[1px] flex justify-between rounded-[13px] px-10 py-8 mt-10 items-center">
        <div className="flex flex-col">
          <h3 className="text-[#2C404B] font-semibold">Email address</h3>
          <div className="flex justify-between mt-6">
            <div className="flex flex-col ">
              <span className="text-xs font-normal text-[#395261]">
                Email address
              </span>
              <span className="text-base font-semibold text-[#2C404B] mt-2">
                Seyi Olalemi
              </span>
            </div>
          </div>
        </div>

        <div className="border-[#DADCE0] border-[1px] px-2 py-1">
          <img src="/edit.svg" />
        </div>
      </div> */}
      <div className="border-[#DADCE0] border-[1px] flex justify-between rounded-[13px] px-10 py-8 mt-10 items-center">
        <div className="flex flex-col">
          <h3 className="text-[#2C404B] font-semibold">Password</h3>
          <div className="flex justify-between mt-6">
            <div className="flex flex-col ">
              <span className="text-xs font-normal text-[#395261]">
                Current password
              </span>
              <span className="text-base font-semibold text-[#2C404B] mt-2">
                ***********
              </span>
            </div>
          </div>
        </div>

        <div
          className="border-[#DADCE0] border-[1px] px-2 py-1 cursor-pointer"
          onClick={() => {
            setIsOpen(true);
          }}
        >
          Change Password
        </div>
      </div>
    </>
  );
};
export default Security;
