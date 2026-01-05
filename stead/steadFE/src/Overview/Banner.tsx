const Banner = ({ title, desc, rightComponent }: any) => {
  return (
    <div className="bg-[#2b1e0a] py-20 ">
      <div className="flex justify-between">
        <div className="w-full lg:w-1/3">
          <span className="font-Inter text-xl font-bold text-[#ECF4F9]">
            {title}
          </span>
          <p className="text-base text-[#ECF4F9] ">{desc}</p>
        </div>
        {rightComponent()}
      </div>
    </div>
  );
};
export default Banner;
