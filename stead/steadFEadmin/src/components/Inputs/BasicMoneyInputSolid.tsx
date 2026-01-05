const BasicMoneyInputSolid = ({ label, value, onChange }: any) => {
  return (
    <div>
      <label className=" text-[#171717] text-base">{label}</label>
      <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-2 text-gray-600">
          $
        </span>
        <input
          type="number"
          className="pl-8 pr-4 py-2 w-full border rounded-lg border-gray-300 focus:outline-none focus:border-blue-500"
          placeholder="0.00"
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  );
};
export default BasicMoneyInputSolid;
