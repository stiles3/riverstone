import NavbarWhite from "../../components/NavbarWhite";
import AuthContainer from "../AuthContainer";
import AuthHeader from "../AuthHeader";
import LoginForm from "./LoginForm";
const Login = () => {
  return (
    <>
      <NavbarWhite />
      <AuthContainer image="/reg_01.jpg">
        <div className="flex mt-20 lg:mt-10 flex-col justify-center items-center">
          <AuthHeader
            title={"Sign in"}
            desc="Log in to your personalized Riverstone II Condos account, accessing a rangeof features tailored to your needs as a community member"
          />
          <LoginForm />
        </div>
      </AuthContainer>
    </>
  );
};
export default Login;
