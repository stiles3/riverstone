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

const AddVendorCheckin = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const user = useSelector((state: any) => state.auth.user);
  const loading = useSelector((state: any) => state.event.loading);
  const resource = useSelector((state: any) => state.auth.resource);

  const [payload, setPayload] = useState({
    title: "Vendor Checkin",
    desc: "Vendor Checkin",
    full_name: "",
    email: "",
    phone: "",
    user: user?.id,
    start_time: "",
    end_time: "",
    company: resource?.company,
    event_type: "f8f5e737-2aaf-4c38-a013-a14ec7cac01c",
    content: "",
    file: null,
    no_of_artisan: 0,
  });

  const [selectedFile, setSelectedFile] = useState<any>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file: any = e.target.files?.[0];
    setSelectedFile(file);
  };

  const onSubmit = () => {
    if (!selectedFile) {
      toast.warn("Image not selected", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    } else {
      dispatch(
        Actions.addEvent(
          {
            owner_resource_id: resource.id,
            event: { ...payload, status: 1 },
            guests: [
              {
                email: payload.email,
                full_name: payload.full_name,
                phone: payload.phone,
              },
            ],
            resource_ids: [resource.id],
            props: [
              {
                nkey: "People Count",
                nvalue: payload.no_of_artisan,
              },
            ],
            attachements: [],
          },
          (data: any) => {
            if (selectedFile) {
              addAttach(data);
            } else {
              toast.success("A new vendor checkin has been created", {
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
    }
  };
  const addAttach = (event: any) => {
    let attachPayload = new FormData();
    attachPayload.append("file", selectedFile);
    attachPayload.append("event", event.id);
    attachPayload.append("user", user.id);
    attachPayload.append("content", payload.content);
    dispatch(
      Actions.addEventAttaches(
        attachPayload,
        event.id,
        () => {
          toast.success("A new vendor checkin has been created", {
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
              : "an error orccured while adding a vendor checkin",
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

        <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-[600px] bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0">
          <div className="flex justify-between w-full">
            <div>
              <h2 className="text-lg font-bold mb-2">
                Add new Vendor Check-in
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
          <div className="overflow-y-auto overscroll-contain max-h-[468px]">
            {" "}
            <div className="my-4 grid grid-cols-2 gap-4 ">
              <div className="col-span-full">
                <BasicInputSolid
                  label="Vendor Name/Visitor Name "
                  value={payload.full_name}
                  onChange={(e: any) => {
                    setPayload({ ...payload, full_name: e.target.value });
                  }}
                />
              </div>

              <BasicInputSolid
                label="Email"
                value={payload.email}
                onChange={(e: any) => {
                  setPayload({ ...payload, email: e.target.value });
                }}
              />
              <BasicInputSolid
                label="Phone"
                value={payload.phone}
                onChange={(e: any) => {
                  setPayload({ ...payload, phone: e.target.value });
                }}
              />
              <BasicInputSolid
                label="Entry time"
                type="datetime-local"
                value={payload.start_time}
                onChange={(e: any) => {
                  setPayload({ ...payload, start_time: e.target.value });
                }}
              />
              <BasicInputSolid
                label="Exit time"
                type="datetime-local"
                value={payload.end_time}
                onChange={(e: any) => {
                  setPayload({ ...payload, end_time: e.target.value });
                }}
              />
              <BasicInputSolid
                label="Number of Visitors/Vendors"
                type="number"
                value={payload.no_of_artisan}
                onChange={(e: any) => {
                  setPayload({ ...payload, no_of_artisan: e.target.value });
                }}
              />
              <div className="col-span-full">
                <BasicUploadsolid
                  label="Upload all relevant visitor info(pictures,letters, etc)"
                  selectedFile={selectedFile}
                  handleFileSelect={handleFileSelect}
                />
                <div className="mb-3" />
              </div>
              <div className="col-span-full">
                <BasicTexareaSolid
                  label="Description"
                  placeholder="Type your details here"
                  value={payload.content}
                  onChange={(e: any) => {
                    setPayload({ ...payload, content: e.target.value });
                  }}
                />
                <div className="mb-6" />
              </div>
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
          </div>
        </form>
      </div>
    </FullModal>
  );
};
export default AddVendorCheckin;
