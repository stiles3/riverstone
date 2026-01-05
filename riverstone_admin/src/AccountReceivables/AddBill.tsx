import { Dispatch, useState } from "react";
import FullModal from "../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import ButtonSmallSolid from "../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import { toast } from "react-toastify";
import BasicMoneyInputSolid from "../components/Inputs/BasicMoneyInputSolid";
import BasicAccountNumberInput from "../components/Inputs/BasicAccountNumberInput";
import BasicTexareaSolid from "../components/Inputs/BasicTexareaSolid";

const AddBill = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.payment.loading);
  const controller = useSelector((state: any) => state.auth.controller);
  const searchList = useSelector((state: any) => state.app.searchList);

  const [payload, setPayload] = useState({
    proof_file: "",
    comment: "",
    amount: "",
    account_number: "",
  });

  const onSubmit = () => {
    const submitPayload = {
      resource_controller_id: controller.id,
      resource_id: searchList.resources[0].id,
      comment: payload.comment,
      amount: payload.amount,
    };

    dispatch(
      Actions.addBill(
        searchList.resources[0].category,
        searchList.resources[0].id,
        submitPayload,
        () => {
          toast.success("Bill was created succesfully", {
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
              : "an error orccured during wallet deposit",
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
          <h2 className="text-lg font-bold mb-2">Add Bill</h2>

          <div className="my-4">
            <BasicAccountNumberInput
              label="Account Number/Email/Unit No"
              placeholder="e.g. unit 0000, example@riverstone.condo, 0023889199"
              value={payload.account_number}
              onChange={(e: any) => {
                setPayload({ ...payload, account_number: e.target.value });
              }}
            />
            <div className="mb-3" />
            <BasicMoneyInputSolid
              label="Amount"
              value={payload.amount}
              onChange={(e: any) => {
                setPayload({ ...payload, amount: e.target.value });
              }}
            />
            <div className="mb-3" />
            <BasicTexareaSolid
              label="Comment"
              value={payload.comment}
              onChange={(e: any) => {
                setPayload({ ...payload, comment: e.target.value });
              }}
            />
            <div className="mb-3" />

            <div className="mb-6" />
            <div className="flex flex-col">
              <ButtonSmallSolid
                name={loading ? "Loading..." : "Submit"}
                action={() => {
                  onSubmit();
                }}
              />
              <div className="mb-3" />
              <ButtonSmallText name="Cancel" />
            </div>
          </div>
        </form>
      </div>
    </FullModal>
  );
};
export default AddBill;
