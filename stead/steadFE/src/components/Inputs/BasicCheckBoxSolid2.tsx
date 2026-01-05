const BasicCheckBoxSolid2 = ({ label, desc, value, onChange, img }: any) => {
  return (
    <div
      className="flex items-center justify-start lg:justify-between border-[#DADCE0] border-[1px] rounded-md px-4 hover:border-[#ffedd4]"
      onClick={onChange}
    >
      <div className="flex w-auto items-center">
        <div
          onClick={onChange}
          className={`"cursor-pointer rounded-full " ${
            value
              ? "w-5 h-5 bg-[#ffedd4] border-[#DADCE0] border-4"
              : "w-5 h-5 border-[#DADCE0] border-2"
          }`}
        />
        <div className="  ml-2">
          <label className=" text-[#171717] text-base font-bold">{label}</label>
        </div>
      </div>

      {desc && (
        <div className=" w-6/12 ml-2">
          <label className=" text-[#171717] text-xs">{desc}</label>
        </div>
      )}
      <div className=" w-10 ml-2 border-[#DADCE0] border-[1px] flex items-center py-2 justify-center rounded-lg m-3">
        <img width={20} src={img} />
      </div>
    </div>
  );
};
export default BasicCheckBoxSolid2;
