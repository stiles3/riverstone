import AuthContainer from "../AuthContainer";
import ForgotForm1 from "./ForgotForm1";
import NavbarWhite from "../../components/NavbarWhite";

const ForgotPassword = () => {
  return (
    <>
      <NavbarWhite />
      <AuthContainer image="/reg_01.jpg">
        <div className="flex flex-col justify-center items-center w-full">
          <ForgotForm1 />;
        </div>
      </AuthContainer>
    </>
  );
};
export default ForgotPassword;
