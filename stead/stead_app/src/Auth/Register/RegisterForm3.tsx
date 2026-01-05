import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import BasicInputSolid from "../../components/Inputs/BasicInputSolid";
import { useSelector, useDispatch } from "react-redux";
import * as Actions from "../../store/actions";
import { Dispatch } from "react";

import AuthWizBar from "../AuthWizBar";
import BasicPasswordInputSolid from "../../components/Inputs/BasicPasswordInputSolid";
import { toast } from "react-toastify";

const RegisterForm3 = ({ currPage, setCurrPage, payload, setPayload }: any) => {
  const loading = useSelector((state: any) => state.auth.loading);
  const dispatch: Dispatch<any> = useDispatch();
  const submitForm = () => {
    dispatch(
      Actions.addUser(
        payload,
        (res: any) => {
          toast.success(res.message, {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          setCurrPage(currPage + 1);
        },
        (err: any) => {
          toast.warning(
            err.phone
              ? err.phone[0]
              : err.email
              ? err.email[0]
              : "an error orccured while registering account",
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
    <div className="w-full">
      <div className="text-[#2C404B] mb-[18px]">
        <h4 className="font-Inter text-2xl font-medium">
          {"Login Information"}
        </h4>
        <p className="font-Inter text-base font-normal">
          {"Do you want to be listed in the community online directory?"}
        </p>
      </div>
      <AuthWizBar currPage={currPage} />
      <form className="py-14 grid grid-cols-2">
        <div className="w-full col-span-full md:pr-[26px] mt-6">
          <BasicInputSolid
            label={"Email address"}
            value={payload.email}
            onChange={(e: any) => {
              setPayload({ ...payload, email: e.target.value });
            }}
          />
        </div>
        <div className="w-full col-span-full md:pr-[26px] mt-6">
          <BasicPasswordInputSolid
            label={"Create Password"}
            value={payload.password}
            onChange={(e: any) => {
              setPayload({ ...payload, password: e.target.value });
            }}
          />
        </div>

        <div className="col-span-full  md:pr-[26px] mt-6">
          <div className="bg-[#5F89A1] text-2xl py-[10px] px-[45px] w-1/4">
            <span>AUWD</span>
          </div>
        </div>
        <div className=" md:col-span-1 mt-6">
          <BasicInputSolid label={"Input Symbols"} />
          <p className="text-xs text-[#2C404B]">
            Type the characters you see in the picture above
          </p>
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
          name={loading ? "Loading..." : "Complete Registration"}
          action={() => {
            submitForm();
          }}
        />
      </div>
      <p className="font-Inter text-xs font-normal text-[#2C404B] mt-11 mb-16">
        By clicking the Register button, you are authorizing the Association or
        its Management to use your email for
        <br /> any official electronic communication
      </p>
    </div>
  );
};
export default RegisterForm3;
