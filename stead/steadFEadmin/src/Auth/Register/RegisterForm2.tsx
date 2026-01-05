import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import BasicCheckBoxSolid from "../../components/Inputs/BasicCheckBoxSolid";

import AuthWizBar from "../AuthWizBar";

const RegisterForm2 = ({ currPage, setCurrPage, payload, setPayload }: any) => {
  return (
    <div className="w-full">
      <div className="text-[#2C404B] mb-[18px]">
        <h4 className="font-Inter text-2xl font-medium">
          {"Director Listing"}
        </h4>
        <p className="font-Inter text-base font-normal">
          {"Do you want to be listed in the community online directory?"}
        </p>
      </div>
      <AuthWizBar currPage={currPage} />
      <div className="col-span-full  mt-14">
        <p className="font-Inter text-base font-normal text-[#2C404B]">
          By selecting to display the information below, you are opting-in for
          it to be available for anyone in the community to see in the published
          directory on this website and on the mobile app.
        </p>
        <p className="font-Inter text-base font-normal text-[#2C404B] mt-3">
          If you do not wish to share your information, do not check a box.
        </p>
      </div>

      <form className="py-14 grid grid-cols-2 w-1/2">
        <div className="col-span-full  mt-6">
          <BasicCheckBoxSolid
            label={"Display Name:"}
            value={payload.display_name}
            onChange={(e: any) => {
              setPayload({ ...payload, display_name: e.target.checked });
            }}
          />
        </div>
        <div className="col-span-full  mt-6">
          <BasicCheckBoxSolid
            label={"Display Address:"}
            value={payload.display_address}
            onChange={(e: any) => {
              setPayload({ ...payload, display_address: e.target.checked });
            }}
          />
        </div>
        <div className="col-span-full  mt-6">
          <BasicCheckBoxSolid
            label={"Display Email Address:"}
            value={payload.display_email}
            onChange={(e: any) => {
              setPayload({ ...payload, display_email: e.target.checked });
            }}
          />
        </div>
        <div className="col-span-full  mt-6">
          <BasicCheckBoxSolid
            label={"Display Phone Number:"}
            value={payload.display_phone}
            onChange={(e: any) => {
              setPayload({ ...payload, display_phone: e.target.checked });
            }}
          />
        </div>
      </form>
      <div className="flex w-full items-center justify-end mb-5">
        <div
          className="text-base font-Inter cursor-pointer p-2 m-2 text-[#2C404B]"
          onClick={() => {
            setCurrPage(currPage - 1);
          }}
        >
          <span>Back</span>
        </div>

        <ButtonSmallSolid
          name={"Continue to Login Information"}
          action={() => {
            setCurrPage(currPage + 1);
          }}
        />
      </div>
    </div>
  );
};
export default RegisterForm2;
