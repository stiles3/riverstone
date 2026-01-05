import AuthWizBar from "../AuthWizBar";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import { useNavigate } from "react-router-dom";

const RegisterForm4 = ({ currPage }: any) => {
  const navigate = useNavigate();

  return (
    <div className="w-full mt-20">
      <AuthWizBar currPage={currPage} />
      <div className="text-[#2C404B] my-[18px] space-y-3 flex flex-col items-center justify-center">
        <h4 className="font-Inter text-2xl font-medium">{"Congratulations"}</h4>
        <p className="font-Inter text-base font-normal">
          {`Thank you for Registering, Your information has been successfully submitted.`}
        </p>
        <p className="font-Inter text-base font-normal">
          {`A verification email has been sent to the email you provided.`}
        </p>
        <p className="font-Inter text-base font-normal">
          {`If you don't see the verification email in your inbox, please check junk/spam for an email from info@riverstone2.condos and click the verification link`}
        </p>
        <p className="font-Inter text-base font-normal">
          {
            "For further assistance please contact manager through manager@riverstone2.condos or info@riverstone2.condos"
          }
        </p>
        <div className="w-full  flex justify-center">
          <ButtonSmallSolid
            name="Go to Login"
            className="w-full"
            action={() => {
              navigate("/signin");
            }}
          />
        </div>
      </div>
    </div>
  );
};
export default RegisterForm4;
