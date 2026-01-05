import { Dispatch, useState } from "react";
import FullModal from "../../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import { toast } from "react-toastify";
import BasicPasswordInputSolid from "../../components/Inputs/BasicPasswordInputSolid";

const ChangePassword = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.auth.loading);

  const [payload, setPayload] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const onSubmit = () => {
    dispatch(
      Actions.changeUserPassword(
        {
          old_password: payload.currentPassword,
          new_password: payload.newPassword,
        },
        () => {
          toast.success("Your password has been updated", {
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
              : "an error orccured while updating password",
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
          <h2 className="text-lg font-bold mb-2">Add attachments</h2>

          <div className="my-4">
            <BasicPasswordInputSolid
              label="Current password"
              value={payload.currentPassword}
              onChange={(e: any) => {
                setPayload({ ...payload, currentPassword: e.target.value });
              }}
            />
            <BasicPasswordInputSolid
              label="New password"
              value={payload.newPassword}
              onChange={(e: any) => {
                setPayload({ ...payload, newPassword: e.target.value });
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
                }}
              />
            </div>
          </div>
        </form>
      </div>
    </FullModal>
  );
};
export default ChangePassword;
