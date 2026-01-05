const BasicSelectInputSolid = ({
  label,
  value,
  onChange,
  className = "mt-2",
  name = "",
  children,
}: any) => {
  return (
    <div>
      <label className=" text-[#171717] text-base">{label}</label>
      <select
        className={
          " bg-[#F2F8FB] border-[#ffedd4] border-[1px] h-12 rounded-[4px] w-full text-[#171717] px-2 " +
          className
        }
        name={name}
        value={value}
        onChange={onChange}
      >
        <option>Select one</option>
        {children}
      </select>
    </div>
  );
};
export default BasicSelectInputSolid;
