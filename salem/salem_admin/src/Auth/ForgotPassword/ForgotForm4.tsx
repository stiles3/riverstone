import { useNavigate } from "react-router-dom";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import AuthHeader from "../AuthHeader";

const ForgotForm4 = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full">
      <AuthHeader title={"All done!"} desc="Your password has been reset." />
      <form className="py-14 grid grid-cols-2">
        <div className="col-span-full mt-14 flex items-center justify-center w-full">
          <ButtonSmallSolid
            className="w-full"
            name={"Proceed to Sign in"}
            action={() => {
              navigate("/signin");
            }}
          />
        </div>
      </form>
      <div className="mb-16"></div>
    </div>
  );
};
export default ForgotForm4;
