import { Dispatch, useState } from "react";
import FullModal from "../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import BasicTexareaSolid from "../components/Inputs/BasicTexareaSolid";
import ButtonSmallSolid from "../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import { toast } from "react-toastify";
import BasicInputSolid from "../components/Inputs/BasicInputSolid";
import BasicUploadsolid from "../components/Inputs/BasicUploadsolid";
import BasicAccountNumberInput from "../components/Inputs/BasicAccountNumberInput";

const ReportViolation = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const user = useSelector((state: any) => state.auth.user);
  const loading = useSelector((state: any) => state.violation.loading);
  const controller = useSelector((state: any) => state.auth.controller);
  const searchList = useSelector((state: any) => state.app.searchList);

  const [payload, setPayload] = useState({
    desc: "",
    content: "",
    account_number: "",
  });

  const [selectedFile, setSelectedFile] = useState<any>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file: any = e.target.files?.[0];
    setSelectedFile(file);
  };

  const onSubmit = () => {
    const workPayload = {
      content: payload.content,
      resource: searchList.resources[0].id,
      posted_by: user.id,
      controller_id: controller.id,
    };
    dispatch(
      Actions.addViolation(
        workPayload,
        controller.id,
        (data: any) => {
          addAttches(data);
        },
        (err: any) => {
          toast.warning(
            err.non_field_errors
              ? err.non_field_errors[0]
              : "an error orccured while reporting a violation",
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

  const addAttches = (data: any) => {
    let violation = data.id;

    let submittedData = new FormData();
    submittedData.append("user", user.id);
    submittedData.append("violation", violation);
    submittedData.append("content", payload.desc);
    submittedData.append("file", selectedFile);

    dispatch(
      Actions.addViolationAttaches(
        submittedData,
        violation,
        () => {
          toast.success(
            "A violation as been reported against " +
              searchList.resources[0].name,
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
          localStorage.removeItem("violate");
        },
        (err: any) => {
          toast.warning(
            err.non_field_errors
              ? err.non_field_errors[0]
              : "an error orccured while reporting a violation",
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
          <h2 className="text-lg font-bold mb-2">Report Violation</h2>
          {searchList && (
            <div className="bg-[#000521] text-white h-24 rounded-lg p-5 space-y-1">
              <div className="flex justify-between">
                <h2 className="text-lg font-bold"> House Name:</h2>
                <h2 className="text-base ">{searchList.resources[0].name}</h2>
              </div>
              <div className="flex justify-between">
                <h2 className="text-lg font-bold"> Unit No:</h2>
                <h2 className="text-base ">
                  {searchList.resources[0].unit_no}
                </h2>
              </div>
            </div>
          )}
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
            <BasicTexareaSolid
              label="Please provide the details of your report"
              placeholder="Type your report here"
              value={payload.content}
              onChange={(e: any) => {
                setPayload({ ...payload, content: e.target.value });
              }}
            />
            <BasicInputSolid
              label="Short Description"
              value={payload.desc}
              onChange={(e: any) => {
                setPayload({ ...payload, desc: e.target.value });
              }}
            />
            <div className="mb-3" />

            <BasicUploadsolid
              label="Attach file"
              selectedFile={selectedFile}
              handleFileSelect={handleFileSelect}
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
              <ButtonSmallText
                name="Cancel"
                action={() => {
                  setIsOpen(false);
                  localStorage.removeItem("violate");
                }}
              />
            </div>
          </div>
        </form>
      </div>
    </FullModal>
  );
};
export default ReportViolation;
