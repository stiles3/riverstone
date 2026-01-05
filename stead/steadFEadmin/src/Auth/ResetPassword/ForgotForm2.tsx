import { useState } from "react";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import BasicInputSolid from "../../components/Inputs/BasicInputSolid";
import OtpInput from "react-otp-input";
import AuthHeader from "../AuthHeader";

const ForgotForm2 = ({ currPage, setCurrPage }: any) => {
  const [otp, setOtp] = useState("");
  return (
    <div className="w-full">
      <AuthHeader
        title={"Reset password"}
        desc="We have sent a code to me@myemail.com"
      />
      <form className="py-14 grid grid-cols-2">
        <div className="w-full col-span-full flex justify-center">
          <OtpInput
            value={otp}
            onChange={setOtp}
            numInputs={4}
            containerStyle={{ width: "50%" }}
            renderSeparator={<span>{"  "}</span>}
            renderInput={(props) => (
              <div className="mx-1">
                <BasicInputSolid label={" "} {...props} />
              </div>
            )}
          />
        </div>
        <div className="col-span-full mt-14 flex items-center justify-center w-full">
          <ButtonSmallSolid
            className="w-1/2"
            name={"Reset Password"}
            action={() => {
              setCurrPage(currPage + 1);
            }}
          />
        </div>
      </form>
      <div className="mb-16">
        <span className="text-[#686868] text-base">
          Did not receive mail?
          <a className="text-[#171717] hover:text-[#7EB7D7]" href="#">
            Click to resend
          </a>
        </span>
      </div>
    </div>
  );
};
export default ForgotForm2;
