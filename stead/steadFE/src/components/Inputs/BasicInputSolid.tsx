const BasicInputSolid = ({
  label,
  value,
  onChange,
  type = "text",
  className = "mt-2",
  placeholder = "",
}: any) => {
  return (
    <div>
      <label className=" text-[#171717] text-base">{label}</label>
      <input
        className={
          " bg-[#F2F8FB] border-[#ffedd4] border-[1px] h-12 rounded-[4px] w-full text-[#171717] px-2 " +
          className
        }
        value={value}
        type={type}
        placeholder={placeholder}
        onChange={onChange}
      />
    </div>
  );
};
export default BasicInputSolid;
