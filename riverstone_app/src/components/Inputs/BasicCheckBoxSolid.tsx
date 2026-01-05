const BasicCheckBoxSolid = ({ label, value, onChange }: any) => {
  return (
    <div className="flex items-center">
      <div className=" w-2/3">
        <label className=" text-[#171717] text-base">{label}</label>
      </div>
      <input
        type="checkbox"
        className=" form-checkbox  mt-2 bg-secondary  h-6 rounded-[4px] w-1/3 text-[#171717] px-2 ring-secondary"
        checked={value}
        onChange={onChange}
      />
    </div>
  );
};
export default BasicCheckBoxSolid;
