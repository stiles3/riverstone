import { Dispatch, useState } from "react";
import FullModal from "../components/Modal/FullModal";
import swal from "sweetalert2";
import { AiOutlineClose } from "react-icons/ai";
import BasicInputSolid from "../components/Inputs/BasicInputSolid";
import BasicUploadsolid from "../components/Inputs/BasicUploadsolid";
import ButtonSmallSolid from "../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import { toast } from "react-toastify";
import BasicMoneyInputSolid from "../components/Inputs/BasicMoneyInputSolid";
import BasicAccountNumberInput from "../components/Inputs/BasicAccountNumberInput";

const AddOfflineOrder = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.payment.loading);
  const controller = useSelector((state: any) => state.auth.controller);
  const searchList = useSelector((state: any) => state.app.searchList);
  const key = useSelector((state: any) => state.app.key);

  const [payload, setPayload] = useState({
    proof_file: "",
    proof_reference: "",
    amount: "",
    account_number: "",
  });

  const [selectedFile, setSelectedFile] = useState<any>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file: any = e.target.files?.[0];
    setSelectedFile(file);
  };

  const onSubmit = () => {
    let attachPayload = new FormData();
    attachPayload.append("proof_file", selectedFile);
    attachPayload.append("proof_reference", payload.proof_reference);
    attachPayload.append("resource_controller_id", controller.id);
    attachPayload.append("amount", payload.amount);
    attachPayload.append(
      "payment_target",
      key === "account_number" ? "wd" : "rwd"
    );
    attachPayload.append("account_number", searchList.account_number);
    attachPayload.append(
      key,
      key === "account_number"
        ? searchList.account_number
        : searchList.resources[0].id
    );

    dispatch(
      Actions.offlinePayment(
        attachPayload,
        () => {
          toast.success(
            "Wallet deposit was succesful. Your account has= been credited",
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
          <h2 className="text-lg font-bold mb-2">Offline Wallet Deposit</h2>

          <div className="my-4">
            <BasicAccountNumberInput
              label="Account Number/Email/Unit No"
              placeholder="e.g. unit 0000, example@stead.ng, 0023889199"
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
            <BasicInputSolid
              label="Payment Reference"
              value={payload.proof_reference}
              onChange={(e: any) => {
                setPayload({ ...payload, proof_reference: e.target.value });
              }}
            />
            <div className="mb-3" />
            <BasicUploadsolid
              label="Attach file"
              selectedFile={selectedFile}
              handleFileSelect={handleFileSelect}
            />

            <div className="mb-6" />
            <div className="flex flex-col">
              <ButtonSmallSolid
                name={loading ? "Loading..." : "Submit"}
                action={() => {
                  swal
                    .fire({
                      title: `"You are about to deposit into the ${
                        key === "account_number"
                          ? ` user wallet of ${searchList.account_number}`
                          : `property wallet of ${searchList.resources[0].name}`
                      } `,
                      showCancelButton: true,
                      confirmButtonText: "Yes",
                      cancelButtonText: "No",
                    })
                    .then((result: any) => {
                      if (result.isConfirmed) {
                        onSubmit();
                      }
                    });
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
export default AddOfflineOrder;
