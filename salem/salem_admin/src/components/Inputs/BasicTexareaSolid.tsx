const BasicTexareaSolid = ({
  label,
  value,
  onChange,
  placeholder = "Write here",
}: any) => {
  return (
    <div>
      <label className=" text-[#171717] text-base">{label}</label>
      <textarea
        className="mt-2 p-4 bg-[#F2F8FB] border-[#7EB7D7] border-[1px] h-auto rounded-[4px] w-full text-[#171717] px-2"
        value={value}
        rows={4}
        placeholder={placeholder}
        onChange={onChange}
      />
    </div>
  );
};
export default BasicTexareaSolid;
