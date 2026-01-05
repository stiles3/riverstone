import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import BasicInputSolid from "../../components/Inputs/BasicInputSolid";
import AuthHeader from "../AuthHeader";

const ForgotForm3 = ({ currPage, setCurrPage }: any) => {
  return (
    <div className="w-full">
      <AuthHeader
        title={"Reset password"}
        desc="Lorem ipsum dolor sit amet consectetur. Elementum lacinia vel urna aliquam elementum ut pretium ut mattis. Interdum ac cursus vivamus lobortis eu vitae."
      />
      <form className="py-14 grid grid-cols-2">
        <div className="w-full col-span-full ">
          <BasicInputSolid label={"Password"} />
        </div>
        <div className="w-full col-span-full mt-6">
          <BasicInputSolid label={"Confirm Password"} />
        </div>
        <div className="col-span-full mt-14 flex items-center justify-center w-full">
          <ButtonSmallSolid
            className="w-full"
            name={"Reset Password"}
            action={() => {
              setCurrPage(currPage + 1);
            }}
          />
        </div>
      </form>
      <div className="mb-16"></div>
    </div>
  );
};
export default ForgotForm3;
