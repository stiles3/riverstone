import { Dispatch, useEffect, useState } from "react";
import FullModal from "../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import BasicInputSolid from "../components/Inputs/BasicInputSolid";
import BasicTexareaSolid from "../components/Inputs/BasicTexareaSolid";
import ButtonSmallSolid from "../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import { toast } from "react-toastify";
import moment from "moment";
import Select from "react-select";

const customStyles = {
  control: (provided: any) => ({
    ...provided,
    backgroundColor: "#F2F8FB",
    borderColor: "#7EB7D7",
    borderWidth: "1px",
    minHeight: "48px", // h-12
    borderRadius: "4px", // rounded-[4px]
    width: "100%", // w-full
    color: "#171717", // text-[#171717]
    paddingLeft: "8px", // px-2
    paddingRight: "8px", // Adjusting padding to match Tailwind's px-2
  }),
  valueContainer: (provided: any) => ({
    ...provided,
    padding: "0 8px", // Adjust padding to ensure content is aligned within the control
  }),
  input: (provided: any) => ({
    ...provided,
    margin: "0px", // Adjust input margin if necessary
  }),
  placeholder: (provided: any) => ({
    ...provided,
    color: "#171717",
  }),
  singleValue: (provided: any) => ({
    ...provided,
    color: "#171717",
  }),
  // Add more custom styles for other parts as needed
};

const EditVendor = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.event.loading);
  const resource = useSelector((state: any) => state.auth.resource);
  const vendor = useSelector((state: any) => state.event.vendor);
  const categories = useSelector((state: any) => state.event.categories);

  const [payload, setPayload] = useState<any>({
    name: "",
    email: "",
    phone: "",
    address: "",
    company: resource?.company,
    description: "",
    pub_start_time: moment(new Date()).format("YYYY-MM-DDTHH:mm"),
    pub_end_time: moment(new Date()).format("YYYY-MM-DDTHH:mm"),
    categories: [],
  });
  useEffect(() => {
    if (vendor) {
      setPayload({
        name: vendor.name,
        email: vendor.email,
        phone: vendor.phone,
        address: vendor.address,
        company: resource?.company,
        description: vendor.description,
        categories: vendor.categories,
        pub_start_time: moment(vendor.publish.start).format("YYYY-MM-DDTHH:mm"),
        pub_end_time: moment(vendor.publish.end).format("YYYY-MM-DDTHH:mm"),
      });
    }
  }, [vendor]);
  console.log(payload);
  const onSubmit = () => {
    let x: any = [];
    for (const item of payload.categories) {
      x = [...x, item.id];
    }
    dispatch(
      Actions.editVendor(
        { ...payload, company_id: resource.company, categories: x },
        vendor.id,
        () => {
          toast.success("Vendor has been updated", {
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
        () => {
          toast.success("Error occured while updating vendor", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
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

        <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-[600px] bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0">
          <div className="flex justify-between w-full">
            <div>
              <h2 className="text-lg font-bold mb-2">Edit vendor</h2>
            </div>

            <button
              className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-base text-red-600 hover:text-gray-700 focus:outline-none z-50"
              onClick={(e) => {
                e.preventDefault();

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
                  value={payload.name}
                  onChange={(e: any) => {
                    setPayload({ ...payload, name: e.target.value });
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

              <div className="col-span-full">
                <BasicTexareaSolid
                  label="Address"
                  placeholder="Type your details here"
                  value={payload.address}
                  onChange={(e: any) => {
                    setPayload({ ...payload, address: e.target.value });
                  }}
                />
                <div className="mb-6" />
              </div>
              <div className="col-span-full">
                <BasicTexareaSolid
                  label="Description"
                  placeholder="Type your description here"
                  value={payload.description}
                  onChange={(e: any) => {
                    setPayload({ ...payload, description: e.target.value });
                  }}
                />
                <div className="mb-6" />
              </div>

              <BasicInputSolid
                label="Date to Publish "
                value={payload.pub_start_time}
                type="datetime-local"
                onChange={(e: any) => {
                  setPayload({ ...payload, pub_start_time: e.target.value });
                }}
              />
              <BasicInputSolid
                label="Date to end Publish"
                value={payload.pub_end_time}
                type="datetime-local"
                onChange={(e: any) => {
                  setPayload({ ...payload, pub_end_time: e.target.value });
                }}
              />
            </div>
            <div className="mb-3">
              {" "}
              <Select
                styles={customStyles}
                defaultValue={payload.categories}
                isMulti
                value={payload.categories}
                noOptionsMessage={({ inputValue }) =>
                  `No options available for "${inputValue}"`
                }
                getOptionLabel={(option: any) => option.name}
                getOptionValue={(option: any) => option.id}
                onChange={(e) => {
                  setPayload({ ...payload, categories: e });
                }}
                options={categories?.results}
              />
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
export default EditVendor;
