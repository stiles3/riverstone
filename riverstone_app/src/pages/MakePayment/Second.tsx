import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";

const Second = ({ currPage, setCurrPage }: any) => {
  return (
    <div className=" w-2/3 px-10">
      <h3 className="text-[#2C404B] font-semibold">Summary</h3>

      <div className="border-[#DADCE0] border-[1px] flex flex-col rounded-[13px] px-10 py-8 mt-10 ">
        <div className="flex justify-between w-1/2 mt-6 items-center">
          <div className="w-1/2">
            <span className="text-xs font-normal text-[#395261]">
              First name
            </span>
          </div>
          <div className="w-1/2">
            <span className="text-sm font-semibold text-[#2C404B] ">Seyi</span>
          </div>
        </div>
        <div className="flex justify-between w-1/2 mt-6 items-center">
          <div className="w-1/2">
            <span className="text-xs font-normal text-[#395261]">
              Last name
            </span>
          </div>
          <div className="w-1/2">
            <span className="text-sm font-semibold text-[#2C404B] ">Seyi</span>
          </div>
        </div>
        <div className="flex justify-between w-1/2 mt-6 items-center">
          <div className="w-1/2">
            <span className="text-xs font-normal text-[#395261]">
              Billing address
            </span>
          </div>
          <div className="w-1/2">
            <span className="text-sm font-semibold text-[#2C404B] ">Seyi</span>
          </div>
        </div>
        <div className="flex justify-between w-1/2 mt-6 items-center">
          <div className="w-1/2">
            <span className="text-xs font-normal text-[#395261]">
              Phone number
            </span>
          </div>
          <div className="w-1/2">
            <span className="text-sm font-semibold text-[#2C404B] ">Seyi</span>
          </div>
        </div>
        <div className="flex justify-between w-1/2 mt-6 items-center">
          <div className="w-1/2">
            <span className="text-xs font-normal text-[#395261]">
              Payment method
            </span>
          </div>
          <div className="w-1/2">
            <span className="text-sm font-semibold text-[#2C404B] ">Seyi</span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex w-full justify-start">
        <div className="w-auto flex items-center justify-start my-2">
          <input
            type="checkbox"
            className=" form-checkbox mr-4  bg-secondary  h-6 rounded-[4px]  text-[#171717] px-2 ring-secondary"
          />

          <label className=" text-[#171717] text-sm">
            Please check to acknowledge our Privacy & Terms Policy
          </label>
        </div>
      </div>
      <div className="w-full  flex justify-center">
        <ButtonSmallSolid
          name="Pay $4,880"
          className="w-3/5"
          action={() => {
            setCurrPage(currPage + 1);
          }}
        />
      </div>
    </div>
  );
};
export default Second;
