import { Dispatch, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import * as Actions from "../../store/actions";
import { toast } from "react-toastify";

const AuthPass = () => {
  const navigate = useNavigate();
  const loading = useSelector((state: any) => state.auth.loading);
  const location = useLocation();
  const dispatch: Dispatch<any> = useDispatch();
  const queryParams = new URLSearchParams(location.search);
  const uidb64 = queryParams.get("uidb64");
  const token = queryParams.get("token");
  useEffect(() => {
    dispatch(
      Actions.verifyUser(
        {
          uid: uidb64,
          token,
          otp: "bqyxiy-f40ee7ba7989e646926ef16276a64672",
          auth_scope: "RESET_PASSWORD",
          auth_provider: "EMAIL_AUTHENTICATOR",
        },
        () => {
          navigate("/signin");
          toast.success("Account verified successfully", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
        },
        () => {
          toast.warning("an error orccured while verifiying account", {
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
  }, []);
  return <div>{loading && <span>Loading</span>}</div>;
};
export default AuthPass;
