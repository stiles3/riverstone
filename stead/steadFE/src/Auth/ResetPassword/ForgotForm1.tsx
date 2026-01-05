import { Dispatch, useState } from "react";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import AuthHeader from "../AuthHeader";
import * as Actions from "../../store/actions";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import BasicPasswordInputSolid from "../../components/Inputs/BasicPasswordInputSolid";

const ForgotForm1 = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.auth.loading);
  const [payload, setPayload] = useState<any>({
    uid: "",
    token: "",
    password: "",
    confirmPassword: "",
    otp: "bqyxiy-f40ee7ba7989e646926ef16276a64672",
    auth_scope: "RESET_PASSWORD",
    auth_provider: "EMAIL_AUTHENTICATOR",
  });
  useEffect(() => {
    const uidb64 = queryParams.get("uidb64");
    const token = queryParams.get("token");
    setPayload({ ...payload, uid: uidb64, token });
    // Now you can use uidb64 and token in your component logic
  }, [location.search]);

  const submit = () => {
    if (payload.password === payload.confirmPassword) {
      dispatch(
        Actions.verifyUser(
          payload,
          () => {
            toast.success("password reset successful", {
              position: "top-right",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });
            navigate("/signin");
          },
          (err: any) => {
            toast.warning(
              err.non_field_errors
                ? err.non_field_errors[0]
                : "an error orccured while resetting password",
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
    } else {
      toast.warning("Password does not correspond", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    }
  };
  return (
    <div className="w-full">
      <AuthHeader
        title={"Create new password"}
        desc="Lorem ipsum dolor sit amet consectetur. Elementum lacinia vel urna aliquam elementum ut pretium ut mattis. Interdum ac cursus vivamus lobortis eu vitae."
      />
      <form className="py-14 grid grid-cols-2">
        <div className="w-full col-span-full ">
          <BasicPasswordInputSolid
            label={"New Password"}
            value={payload.password}
            onChange={(e: any) => {
              setPayload({ ...payload, password: e.target.value });
            }}
          />
        </div>
        <div className="w-full col-span-full ">
          <BasicPasswordInputSolid
            label={"Confirm Password"}
            value={payload.confirmPassword}
            onChange={(e: any) => {
              setPayload({ ...payload, confirmPassword: e.target.value });
            }}
          />
        </div>
        <div className="col-span-full mt-14 flex items-center justify-center w-full">
          <ButtonSmallSolid
            className="w-full"
            name={loading ? "Loading..." : "Reset Password"}
            action={() => {
              submit();
              //   setCurrPage(currPage + 1);
            }}
          />
        </div>
      </form>
      <div className="mb-16">
        <span className="text-[#686868] text-base">
          Remeber your password{" "}
          <a className="text-[#171717] hover:text-[#ffedd4]" href="/signin">
            Sign in
          </a>
        </span>
      </div>
    </div>
  );
};
export default ForgotForm1;
