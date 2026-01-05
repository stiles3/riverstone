import { useState } from "react";
import AuthContainer from "../AuthContainer";
import AuthHeader from "../AuthHeader";
import RegisterForm1 from "./RegisterForm1";
import RegisterForm2 from "./RegisterForm2";
import RegisterForm3 from "./RegisterForm3";
import NavbarWhite from "../../components/NavbarWhite";
import RegisterForm4 from "./RegisterForm4";

const Register = () => {
  const [currPage, setCurrPage] = useState(1);
  const [payload, setPayload] = useState({
    email: "",
    fullname: "",
    phone: "",
    password: "",
    auth_provider: "EMAIL_AUTHENTICATOR",
    first_name: "",
    last_name: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    unit_no: "",
    display_email: true,
    display_phone: false,
    display_address: true,
    display_name: false,
  });

  const getCurr = () => {
    switch (currPage) {
      case 1:
        return (
          <RegisterForm1
            setPayload={setPayload}
            payload={payload}
            currPage={currPage}
            setCurrPage={setCurrPage}
          />
        );

      case 2:
        return (
          <RegisterForm2
            setPayload={setPayload}
            payload={payload}
            currPage={currPage}
            setCurrPage={setCurrPage}
          />
        );

      case 3:
        return (
          <RegisterForm3
            setPayload={setPayload}
            payload={payload}
            currPage={currPage}
            setCurrPage={setCurrPage}
          />
        );
      case 4:
        return (
          <RegisterForm4
            setPayload={setPayload}
            payload={payload}
            currPage={currPage}
            setCurrPage={setCurrPage}
          />
        );
      default:
        return <RegisterForm1 currPage={currPage} setCurrPage={setCurrPage} />;
    }
  };
  return (
    <>
      <NavbarWhite />
      <AuthContainer image="/reg_01.jpg" type="reg">
        <div className="flex flex-col w-full mb-16">
          {currPage === 1 || currPage === 2 || currPage === 3 ? (
            <AuthHeader
              title={"Register"}
              desc="Create a new Riverstone II Condos account to gain access to community resources, notifications, and important updates, 

Admin will verify your information and give you access to your Riverstone II Condos Dashboard 
"
            />
          ) : null}

          {getCurr()}
          <p className="text-red-600 pb-10">
            Note: (If an account has already been created for you, please
            request for the username and password from the manager.) Secure your
            account after receiving your login details by changing your password
            once logged into the Riverstone II Condos Dashboard through the
            profile section of the Dasboard
          </p>
        </div>
      </AuthContainer>
    </>
  );
};
export default Register;
