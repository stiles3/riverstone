import { Dispatch, useState } from "react";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import BasicInputSolid from "../../components/Inputs/BasicInputSolid";
import AuthHeader from "../AuthHeader";
import * as Actions from "../../store/actions";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const ForgotForm1 = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.auth.loading);
  const [email, setEmail] = useState("");
  const submit = () => {
    const payload = { username: email, auth_provider: "EMAIL_AUTHENTICATOR" };
    dispatch(
      Actions.resetUser(
        payload,
        () => {
          toast.success("a reset mail has been sent to your email addess ", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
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
  };
  return (
    <div className="w-full">
      <AuthHeader
        title={"Reset password"}
        desc="You can easily recover your password here incase you forgot it. A reset mail will be forwarded to you once you submit your account email to the input below"
      />
      <form className="py-14 grid grid-cols-2">
        <div className="w-full col-span-full ">
          <BasicInputSolid
            label={"Email Address"}
            value={email}
            onChange={(e: any) => {
              setEmail(e.target.value);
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
          <a className="text-[#171717] hover:text-[#7EB7D7]" href="/signin">
            Sign in
          </a>
        </span>
      </div>
    </div>
  );
};
export default ForgotForm1;
