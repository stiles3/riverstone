import { useSelector } from "react-redux";
import { BsHouseDoorFill } from "react-icons/bs";
import { formatCurrency } from "../../utils/Helpers";
const MainBanner = ({ title, desc, rightComponent }: any) => {
  const resource = useSelector((state: any) => state.auth.resource);
  const resources = useSelector((state: any) => state.auth.resources);
  return (
    <div className="bg-primary py-20 pb-44">
      <div className="flex justify-between">
        <div className=" w-full lg:w-1/3">
          <div className="flex mb-3">
            <BsHouseDoorFill className="text-2xl text-white" />
            <span className="font-Inter text-xl font-semibold text-[#ECF4F9] ml-3">
              {resource && resource.name}(
              {resources.length > 0 && formatCurrency(resource.unit_balance)})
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
export default MainBanner;
