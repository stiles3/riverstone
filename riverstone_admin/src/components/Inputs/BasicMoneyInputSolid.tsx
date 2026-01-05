const BasicMoneyInputSolid = ({ label, value, onChange }: any) => {
  return (
    <div>
      <label className=" text-[#171717] text-base">{label}</label>
      <div className="relative mt-1">
        <span className="absolute inset-y-0 left-0 flex items-center pl-2 text-gray-600">
          $
        </span>
        <input
          type="number"
          className="pl-8 pr-4 py-2 w-full border-[#7EB7D7] border-[1px] bg-[#F2F8FB] rounded-lg  focus:outline-none focus:border-blue-500"
          placeholder="0.00"
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  );
};
export default BasicMoneyInputSolid;
