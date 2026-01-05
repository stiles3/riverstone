import { Dispatch, useState } from "react";
import FullModal from "../../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import BasicInputSolid from "../../components/Inputs/BasicInputSolid";
import BasicTexareaSolid from "../../components/Inputs/BasicTexareaSolid";
import BasicUploadsolid from "../../components/Inputs/BasicUploadsolid";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import { toast } from "react-toastify";

const AddAccRequest = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const user = useSelector((state: any) => state.auth.user);
  const loading = useSelector((state: any) => state.work.loading);
  const resource = useSelector((state: any) => state.auth.resource);

  const [payload, setPayload] = useState({ desc: "", content: "" });

  const [selectedFile, setSelectedFile] = useState<any>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file: any = e.target.files?.[0];
    setSelectedFile(file);
  };

  const onSubmit = () => {
    const workPayload = {
      desc: payload.desc,
      resource: resource.id,
      order_status: "3803f021-64e4-42fe-86f9-e35e60584f3f",
      order_type: "1c133804-3264-43b2-a2c3-02a05c87c205",
    };
    dispatch(
      Actions.addAcc(
        workPayload,
        resource.company,
        (data: any) => {
          if (selectedFile) {
            addAttach(data);
          } else {
            toast.success("An ACC request has been made successfully.", {
              position: "top-right",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });
            setIsOpen(false);
          }
        },
        () => {}
      )
    );
  };
  const addAttach = (work: any) => {
    let attachPayload = new FormData();
    attachPayload.append("file", selectedFile);
    attachPayload.append("work_order", work.id);
    attachPayload.append("user", user.id);
    attachPayload.append("content", payload.content);
    dispatch(
      Actions.addWorkAttach(
        attachPayload,
        resource.company,
        work.id,
        () => {
          toast.success("An ACC request has been made successfully.", {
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
              : "an error orccured while adding a work order",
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
              <h2 className="text-lg font-bold mb-2">New Acc Request</h2>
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
            <BasicTexareaSolid
              label="Please provide the details of your request"
              placeholder="Type your details here"
              value={payload.content}
              onChange={(e: any) => {
                setPayload({ ...payload, content: e.target.value });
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
export default AddAccRequest;
