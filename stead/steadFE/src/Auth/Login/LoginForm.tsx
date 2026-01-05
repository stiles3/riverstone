import { Dispatch, useState } from "react";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import BasicInputSolid from "../../components/Inputs/BasicInputSolid";
import BasicPasswordInputSolid from "../../components/Inputs/BasicPasswordInputSolid";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.auth.loading);
  const [currLog, setCurrLog] = useState("email");
  const [payload, setPayload] = useState({
    account_number: "",
    username: "",
    password: "",
    auth_provider: "EMAIL_AUTHENTICATOR",
  });
  const submitForm = () => {
    let submittedData: any = {
      password: payload.password,
      auth_provider: payload.auth_provider,
    };
    if (currLog === "num") {
      submittedData = {
        ...submittedData,
        account_number: payload.account_number,
      };
    } else if (currLog === "email") {
      submittedData = {
        ...submittedData,
        username: payload.username,
      };
    }
    if (
      (payload.username && payload.password) ||
      (payload.account_number && payload.password)
    ) {
      dispatch(
        Actions.loginUser(
          submittedData,
          () => {
            navigate("/overview");
          },
          (err: any) => {
            toast.warning(
              err.non_field_errors
                ? err.non_field_errors[0]
                : "an error orccured while logging in to your account",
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
    }
  };
  return (
    <div className="w-full">
      <div className="text-sm font-medium text-center text-gray-500 border-b border-gray-200 dark:text-gray-400 dark:border-gray-700">
        <ul className="flex flex-wrap -mb-px">
          <li className="mr-2">
            <a
              href="#"
              className={
                currLog === "email"
                  ? "inline-block p-4 text-blue-600 border-b-2 border-blue-600 rounded-t-lg active dark:text-blue-500 dark:border-blue-500"
                  : "inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
              }
              aria-current="page"
              onClick={(e) => {
                e.preventDefault();
                setCurrLog("email");
              }}
            >
              Email
            </a>
          </li>
          {/*  <li className="mr-2">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setCurrLog("num");
              }}
              className={
                currLog === "num"
                  ? "inline-block p-4 text-blue-600 border-b-2 border-blue-600 rounded-t-lg active dark:text-blue-500 dark:border-blue-500"
                  : "inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
              }
            >
              Account Number
            </a>
          </li> */}
        </ul>
      </div>

      <form className="py-14 grid grid-cols-2">
        {currLog === "num" && (
          <div className="w-full col-span-full ">
            <BasicInputSolid
              label={"Account Number"}
              type="text"
              value={payload.account_number}
              onChange={(e: any) => {
                setPayload({
                  ...payload,
                  account_number: e.target.value,
                });
              }}
            />
          </div>
        )}
        {currLog === "email" && (
          <div className="w-full col-span-full ">
            <BasicInputSolid
              label={"Email Address"}
              type="email"
              value={payload.username}
              onChange={(e: any) => {
                setPayload({
                  ...payload,
                  username: e.target.value,
                });
              }}
            />
          </div>
        )}

        <div className="w-full col-span-full mt-6 ">
          <BasicPasswordInputSolid
            label={"Password"}
            value={payload.password}
            onChange={(e: any) => {
              setPayload({ ...payload, password: e.target.value });
            }}
          />
        </div>
        <div className="w-full col-span-full flex items-end justify-end">
          <a
            className="text-[#000000] text-base hover:text-[#ffedd4]"
            href="/forgot"
          >
            Forgot Password?
          </a>
        </div>

        <div className="col-span-full mt-14 flex items-center justify-center w-full">
          <ButtonSmallSolid
            className="w-full"
            name={loading ? "Loading..." : "Sign in"}
            action={() => {
              submitForm();
            }}
          />
        </div>
      </form>
      <div className="mb-16">
        <span className="text-[#686868] text-base">
          Not a member{" "}
          <a className="text-[#171717] hover:text-[#ffedd4]" href="/signup">
            Register
          </a>
        </span>
      </div>
    </div>
  );
};
export default LoginForm;
