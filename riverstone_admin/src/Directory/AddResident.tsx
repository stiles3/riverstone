import { Dispatch, useState } from "react";
import FullModal from "../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import BasicInputSolid from "../components/Inputs/BasicInputSolid";
import ButtonSmallSolid from "../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import { toast } from "react-toastify";

const AddResident = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.work.loading);

  const [payload, setPayload] = useState({
    email: "",
    fullname: "",
    phone: "",
    password: "123admin123",
    auth_provider: "EMAIL_AUTHENTICATOR",
    first_name: "",
    last_name: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    unit_no: "",
    display_email: true,
    display_phone: false,
    display_address: true,
    display_name: false,
  });

  const onSubmit = () => {
    dispatch(
      Actions.addResident(
        { ...payload, fullname: payload.first_name + " " + payload.last_name },
        () => {
          toast.success("A new resident has been added", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          setIsOpen(false);
        },
        (err: any) => {
          toast.warning(
            err.non_field_errors
              ? err.non_field_errors[0]
              : "an error orccured while adding a resident",
            {
              position: "top-right",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            }
          );
        }
      )
    );
  };

  return (
    <FullModal isOpen={isOpen}>
      <button
        className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-red-600 hover:text-gray-700 focus:outline-none z-50"
        onClick={() => {
          setIsOpen(false);
        }}
      >
        <AiOutlineClose size={24} />
      </button>
      <div className="relative flex flex-col items-center justify-center h-full">
        <div className="flex justify-end"></div>

        <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-[500px] bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0">
          <h2 className="text-lg font-bold mb-2">New Resident</h2>

          <div className="my-4 overflow-y-auto max-h-[450px]">
            <BasicInputSolid
              label="Email"
              value={payload.email}
              onChange={(e: any) => {
                setPayload({ ...payload, email: e.target.value });
              }}
            />
            <div className="mb-3" />
            <BasicInputSolid
              label="First name"
              value={payload.first_name}
              onChange={(e: any) => {
                setPayload({ ...payload, first_name: e.target.value });
              }}
            />
            <div className="mb-3" />
            <BasicInputSolid
              label="Last name"
              value={payload.last_name}
              onChange={(e: any) => {
                setPayload({ ...payload, last_name: e.target.value });
              }}
            />
            <div className="mb-3" />
            <BasicInputSolid
              label="Phone"
              value={payload.phone}
              onChange={(e: any) => {
                setPayload({ ...payload, phone: e.target.value });
              }}
            />
            <div className="mb-3" />
            <BasicInputSolid
              label="Address"
              value={payload.address}
              onChange={(e: any) => {
                setPayload({ ...payload, address: e.target.value });
              }}
            />
            <div className="mb-3" />
            <BasicInputSolid
              label="City"
              value={payload.city}
              onChange={(e: any) => {
                setPayload({ ...payload, city: e.target.value });
              }}
            />
            <div className="mb-3" />
            <BasicInputSolid
              label="State"
              value={payload.state}
              onChange={(e: any) => {
                setPayload({ ...payload, state: e.target.value });
              }}
            />
            <div className="mb-3" />{" "}
            <BasicInputSolid
              label="Zip"
              value={payload.zip}
              onChange={(e: any) => {
                setPayload({ ...payload, zip: e.target.value });
              }}
            />
            <div className="mb-3" />
            <BasicInputSolid
              label="Unit No."
              value={payload.unit_no}
              onChange={(e: any) => {
                setPayload({ ...payload, unit_no: e.target.value });
              }}
            />
            <div className="mb-6" />
          </div>
          <div className="flex flex-col">
            <ButtonSmallSolid
              name={loading ? "Loading..." : "Submit"}
              action={() => {
                onSubmit();
              }}
            />
            <div className="mb-3" />
            <ButtonSmallText
              name="Cancel"
              action={() => {
                setIsOpen(false);
              }}
            />
          </div>
        </form>
      </div>
    </FullModal>
  );
};
export default AddResident;
