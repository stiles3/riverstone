import { useSelector } from "react-redux";
import UpdateUser from "./UpdateUser";
import { useState } from "react";
// @ts-ignore
import Avatar from "react-user-avatar";

const Profile = () => {
  const [isOpen, setIsOpen] = useState(false);
  const user = useSelector((state: any) => state.auth.user);
  const profile = useSelector((state: any) => state.auth.profile);
  const resource = useSelector((state: any) => state.auth.resource);
  return (
    <>
      <UpdateUser isOpen={isOpen} setIsOpen={setIsOpen} />
      <h3 className="text-[#2C404B] font-semibold">Profile</h3>

      <div className="border-[#DADCE0] border-[1px] flex justify-between rounded-[13px] px-10 py-8 mt-10 items-center">
        <div className="flex flex-col md:flex-row">
          <div className="hidden lg:block">
            <Avatar
              size="100"
              name={user.fullname ? user.fullname : "N/A"}
              src={profile?.display_picture}
            />
          </div>

          <div className="block lg:hidden">
            <Avatar
              size="40"
              name={user.fullname ? user.fullname : "N/A"}
              src={profile?.display_picture}
            />
          </div>
          <div className="flex flex-col md:ml-5">
            <span className="text-sm font-semibold text-[#2C404B]">
              {user?.fullname}
            </span>
            <span className="text-xs font-normal text-[#395261]">
              {user.account_number ? user.account_number : "N/A"}
            </span>
            <span className="text-xs font-normal text-[#395261]">
              {resource?.address}
            </span>
          </div>
        </div>

        <div
          className="border-[#DADCE0] border-[1px] px-2 py-1 cursor-pointer"
          onClick={() => {
            setIsOpen(true);
          }}
        >
          <img src="/edit.svg" />
        </div>
      </div>
      <div className="border-[#DADCE0] border-[1px] flex flex-col rounded-[13px] px-3  md:px-10 py-8 mt-10 ">
        <h3 className="text-[#2C404B] font-semibold">Personal information</h3>
        <div className="flex justify-between md:w-2/3   lg:w-1/2 mt-6 gap-4">
          <div className="flex flex-col w-1/2 ">
            <span className="text-xs font-normal text-[#395261]">Username</span>
            <span className="text-sm font-semibold text-[#2C404B] mt-2">
              {user?.fullname}
            </span>
          </div>
          <div className="flex flex-col w-1/2 items-end">
            <span className="text-xs font-normal text-[#395261]">
              First name
            </span>
            <span className="text-sm font-semibold text-[#2C404B] mt-2">
              {profile?.first_name}
            </span>
          </div>
        </div>
        <div className="flex justify-between md:w-2/3  lg:w-1/2 mt-6 gap-4">
          <div className="flex flex-col w-1/2">
            <span className="text-xs font-normal text-[#395261]">
              Middle name
            </span>
            <span className="text-sm font-semibold text-[#2C404B] mt-2">
              {profile?.middle_name}
            </span>
          </div>
          <div className="flex flex-col w-1/2 justify-end items-end">
            <span className="text-xs font-normal text-[#395261]">
              Last name
            </span>
            <span className="text-sm font-semibold text-[#2C404B] mt-2">
              {profile?.last_name}
            </span>
          </div>
        </div>
        <div className="flex justify-between md:w-2/3  lg:w-1/2 mt-6 gap-4">
          <div className="flex flex-col w-1/2">
            <span className="text-xs font-normal text-[#395261] ">
              Email address
            </span>
            <span className="text-sm font-semibold text-[#2C404B] mt-2">
              {user?.email}
            </span>
          </div>
          <div className="flex flex-col w-1/2 items-end">
            <span className="text-xs font-normal text-[#395261]">Mobile</span>
            <span className="text-sm font-semibold text-[#2C404B] mt-2">
              {user?.phone}
            </span>
          </div>
        </div>
        <div className="flex justify-between md:w-2/3  lg:w-1/2 mt-6 gap-4">
          <div className="flex flex-col w-1/2 ">
            <span className="text-xs font-normal text-[#395261]">
              Work Phone
            </span>
            <span className="text-sm font-semibold text-[#2C404B] mt-2">
              {profile?.work_phone}
            </span>
          </div>
          <div className="flex flex-col w-1/2 items-end">
            <span className="text-xs font-normal text-[#395261]">
              Home phone
            </span>
            <span className="text-sm font-semibold text-[#2C404B] mt-2">
              {profile?.home_phone}
            </span>
          </div>
        </div>
      </div>
      <div className="border-[#DADCE0] border-[1px] flex flex-col rounded-[13px] px-10 py-8 mt-10 ">
        <h3 className="text-[#2C404B] font-semibold">Address</h3>
        <div className="flex justify-between md:w-2/3  lg:w-1/2 mt-6 gap-4">
          <div className="flex flex-col ">
            <span className="text-xs font-normal text-[#395261]">
              Flat number
            </span>
            <span className="text-sm font-semibold text-[#2C404B] mt-2">
              {resource?.unit_no}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs font-normal text-[#395261]">Address</span>
            <span className="text-sm font-semibold text-[#2C404B] mt-2">
              {resource?.address}
            </span>
          </div>
        </div>
        <div className="flex justify-between md:w-2/3  lg:w-1/2 mt-6 gap-4">
          <div className="flex flex-col ">
            <span className="text-xs font-normal text-[#395261]">City</span>
            <span className="text-sm font-semibold text-[#2C404B] mt-2">
              {resource?.city}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs font-normal text-[#395261]">Zone</span>
            <span className="text-sm font-semibold text-[#2C404B] mt-2">
              {resource?.category.name}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};
export default Profile;
