import ButtonSmallSolid from "../components/Buttons/ButtonSmallSolid";
import { useNavigate } from "react-router-dom";

const Third = () => {
  const navigate = useNavigate();
  return (
    <div className=" w-2/3 px-10 flex flex-col justify-center items-center">
      <div className="mt-4 flex w-full justify-center mb-20">
        <div className="w-auto flex flex-col items-center justify-start my-2">
          <img src="checked_outline.svg" />

          <label className=" text-[#171717] text-sm font-bold">
            Payment successful
          </label>
        </div>
      </div>
      <div className="w-full  flex justify-center">
        <ButtonSmallSolid
          name="Go to Dashboard"
          className="w-full"
          action={() => {
            navigate("/overview");
          }}
        />
      </div>
    </div>
  );
};
export default Third;
