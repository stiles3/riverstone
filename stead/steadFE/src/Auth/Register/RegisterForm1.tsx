import { toast } from "react-toastify";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import BasicInputSolid from "../../components/Inputs/BasicInputSolid";

import AuthWizBar from "../AuthWizBar";

const RegisterForm1 = ({ currPage, setCurrPage, payload, setPayload }: any) => {
  const verifyComplete = (callback: any) => {
    let isValid = true;
    let conList = [
      "first_name",
      "last_name",
      "address",
      "city",
      "unit_no",
      "state",
      "zip",
      "phone",
    ];
    for (const field of conList) {
      if (payload[field] === "") {
        isValid = false;
        toast.warning(field + " was ommited. Fill in the field to proceed", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      }
    }
    if (isValid) {
      callback();
    }
  };
  return (
    <div className="w-full">
      <div className="text-[#2C404B] mb-[18px]">
        <h4 className="font-Inter text-2xl font-medium">
          {"User  information"}
        </h4>
        <p className="font-Inter text-base font-normal">
          {"(Used for verification only)"}
        </p>
      </div>
      <AuthWizBar currPage={currPage} />
      <form className="py-14 grid grid-cols-2">
        <div className="col-span-full md:col-span-1 md:pr-[26px] mt-6">
          <BasicInputSolid
            label={"First Name"}
            value={payload.first_name}
            onChange={(e: any) => {
              setPayload({ ...payload, first_name: e.target.value });
            }}
          />
        </div>
        <div className="col-span-full md:col-span-1 mt-6">
          <BasicInputSolid
            label={"Last Name"}
            value={payload.last_name}
            onChange={(e: any) => {
              setPayload({ ...payload, last_name: e.target.value });
            }}
          />
        </div>
        <div className="col-span-full md:col-span-1 md:pr-[26px] mt-6">
          <BasicInputSolid
            label={"Address"}
            value={payload.address}
            onChange={(e: any) => {
              setPayload({ ...payload, address: e.target.value });
            }}
          />
        </div>
        <div className="col-span-full md:col-span-1 mt-6">
          <BasicInputSolid
            label={"City"}
            value={payload.city}
            onChange={(e: any) => {
              setPayload({ ...payload, city: e.target.value });
            }}
          />
        </div>
        <div className="col-span-full md:col-span-1 md:pr-[26px] mt-6">
          <BasicInputSolid
            label={"State"}
            value={payload.state}
            onChange={(e: any) => {
              setPayload({ ...payload, state: e.target.value });
            }}
          />
        </div>
        <div className="col-span-full md:col-span-1 mt-6">
          <BasicInputSolid
            label={"Zip"}
            value={payload.zip}
            onChange={(e: any) => {
              setPayload({ ...payload, zip: e.target.value });
            }}
          />
        </div>
        <div className="col-span-full md:col-span-1 md:pr-[26px] mt-6">
          <BasicInputSolid
            label={"Unit Number"}
            value={payload.unit_no}
            onChange={(e: any) => {
              setPayload({ ...payload, unit_no: e.target.value });
            }}
          />
        </div>
        <div className="col-span-full md:col-span-1 mt-6">
          <BasicInputSolid
            label={"Phone Number"}
            value={payload.phone}
            onChange={(e: any) => {
              setPayload({ ...payload, phone: e.target.value });
            }}
          />
        </div>
        <div className="col-span-full mt-14 flex items-end justify-end">
          <ButtonSmallSolid
            name={"Continue to Director Listing"}
            action={() => {
              verifyComplete(() => {
                setCurrPage(currPage + 1);
              });
            }}
          />
        </div>
      </form>
    </div>
  );
};
export default RegisterForm1;
