import { Dispatch, useState } from "react";
import FullModal from "../../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import { toast } from "react-toastify";
import BasicInputSolid from "../../components/Inputs/BasicInputSolid";

const AddGuest = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const user = useSelector((state: any) => state.auth.user);
  const vendorCheckin = useSelector((state: any) => state.event.vendorCheckin);
  const loading = useSelector((state: any) => state.event.loading);

  const [payload, setPayload] = useState({
    full_name: "",
    email: "",
    phone: "",
  });

  const onSubmit = () => {
    dispatch(
      Actions.addEventGuest(
        { ...payload, event: vendorCheckin.id, user: user.id },
        vendorCheckin.id,
        () => {
          toast.success("A new guest has been added to this vendor checkin", {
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
              : "an error orccured while adding a guest",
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
          console.log("ad");
          setIsOpen(false);
        }}
      >
        <AiOutlineClose size={24} />
      </button>
      <div className="relative flex flex-col items-center justify-center h-full">
        <div className="flex justify-end"></div>

        <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-[500px] bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0">
          <div className="flex justify-between w-full">
            <div>
              <h2 className="text-lg font-bold mb-2">
                Add Guest ({vendorCheckin?.ref})
              </h2>
            </div>

            <button
              className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-base text-red-600 hover:text-gray-700 focus:outline-none z-50"
              onClick={(e) => {
                e.preventDefault();
                console.log("ad");
                setIsOpen(false);
              }}
            >
              close
            </button>
          </div>

          <div className="my-4">
            <BasicInputSolid
              label="Full Name"
              value={payload.full_name}
              onChange={(e: any) => {
                setPayload({ ...payload, full_name: e.target.value });
              }}
            />

            <div className="mb-3" />
            <BasicInputSolid
              label="Full Name"
              value={payload.email}
              onChange={(e: any) => {
                setPayload({ ...payload, email: e.target.value });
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
            <div className="mb-6" />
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
                  setPayload({ full_name: "", email: "", phone: "" });
                }}
              />
            </div>
          </div>
        </form>
      </div>
    </FullModal>
  );
};
export default AddGuest;
