const BasicInputSolid = ({
  label,
  value,
  onChange,
  type = "text",
  className = "mt-2",
}: any) => {
  return (
    <div>
      <label className=" text-[#171717] text-base">{label}</label>
      <input
        className={
          " bg-white border-primary border-[1px] h-12 rounded-[4px] w-full text-[#171717] px-2 " +
          className
        }
        value={value}
        type={type}
        onChange={onChange}
      />
    </div>
  );
};
export default BasicInputSolid;
