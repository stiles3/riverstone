import { useSelector } from "react-redux";
import { BsHouseDoorFill } from "react-icons/bs";

const Banner = ({ title, desc, rightComponent }: any) => {
  const resource = useSelector((state: any) => state.auth.resource);
  return (
    <div className="bg-[#000521] py-20 ">
      <div className="flex justify-between">
        <div className="w-full lg:w-1/3">
          <div className="flex mb-3">
            <BsHouseDoorFill className="text-2xl text-white" />
            <span className="font-Inter text-xl font-semibold text-[#ECF4F9] ml-3">
              {resource && resource.name}
            </span>
          </div>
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
