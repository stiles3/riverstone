import { Dispatch, useState } from "react";
import FullModal from "../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import BasicInputSolid from "../components/Inputs/BasicInputSolid";
import BasicUploadsolid from "../components/Inputs/BasicUploadsolid";
import ButtonSmallSolid from "../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import { toast } from "react-toastify";
import BasicSelectInputSolid from "../components/Inputs/BasicSelectInputSolid";

const AddWorkOrder = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.doc.loading);
  const controller = useSelector((state: any) => state.auth.controller);
  const folders = useSelector((state: any) => state.doc.folders);

  const [payload, setPayload] = useState({ file_name: "", folder: "" });

  const [selectedFile, setSelectedFile] = useState<any>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file: any = e.target.files?.[0];
    setSelectedFile(file);
  };

  const onSubmit = () => {
    addAttach();
  };
  const addAttach = () => {
    let attachPayload = new FormData();
    attachPayload.append("file", selectedFile);
    attachPayload.append("controller_id", controller.id);
    attachPayload.append("folder_id", payload.folder);
    attachPayload.append("file_name", payload.file_name);
    dispatch(
      Actions.addFiles(
        attachPayload,
        () => {
          toast.success("A new file has been added to folder", {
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
          setIsOpen(false);
        }}
      >
        <AiOutlineClose size={24} />
      </button>
      <div className="relative flex flex-col items-center justify-center h-full">
        <div className="flex justify-end"></div>

        <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-[500px] bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0">
          <h2 className="text-lg font-bold mb-2">New file</h2>

          <div className="my-4">
            <BasicInputSolid
              label="File Name"
              value={payload.file_name}
              onChange={(e: any) => {
                setPayload({ ...payload, file_name: e.target.value });
              }}
            />
            <div className="mb-3" />
            <BasicSelectInputSolid
              label="Select Folder"
              value={payload.folder}
              onChange={(e: any) => {
                setPayload({ ...payload, folder: e.target.value });
              }}
            >
              {folders.map((folder: any, idx: any) => {
                return (
                  <option key={idx} value={folder.id}>
                    {folder.title}
                  </option>
                );
              })}
            </BasicSelectInputSolid>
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
export default AddWorkOrder;
