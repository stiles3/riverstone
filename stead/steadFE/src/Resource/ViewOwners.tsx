import FullModal from "../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";

import ButtonSmallText from "../components/Buttons/ButtonSmallText";
import { useSelector } from "react-redux";

const ViewOwners = ({ isOpen, setIsOpen }: any) => {
  const owners = useSelector((state: any) => state.resource.owners);

  return (
    <FullModal isOpen={isOpen}>
      <button
        className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-red-600 hover:text-gray-700 focus:outline-none z-50"
        onClick={() => {
          setIsOpen(false);
        }}
      >
        <AiOutlineClose size={24} />
      </button>
      <div className="relative flex flex-col items-center justify-center h-full">
        <div className="flex justify-end"></div>

        <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-[500px] bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0">
          <h2 className="text-lg font-bold mb-2">View Owners</h2>

          <div className="space-y-2 gap-5 grid grid-cols-1  overflow-y-auto overscroll-contain max-h-[468px]">
            {owners.map((res: any, idx: any) => {
              return (
                <div
                  className={`bg-white text-[#2b1e0a] h-auto min-h-24 rounded-lg p-5  shadow cursor-pointer border-2 border-[#2b1e0a]`}
                  onClick={() => {
                    // dispatch(Actions.selectResource(res));
                  }}
                  key={idx}
                >
                  <div className=" justify-between">
                    <h2 className="text-lg font-bold"> {res.user?.fullname}</h2>
                    <h2 className="text-base ">{res.user?.email}</h2>
                    <h2 className="text-base ">{res.user?.phone}</h2>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="my-4">
            <div className="flex flex-col">
              <div className="mb-3" />
              <ButtonSmallText
                name="Cancel"
                action={() => {
                  setIsOpen(false);
                  localStorage.removeItem("violate");
                }}
              />
            </div>
          </div>
        </form>
      </div>
    </FullModal>
  );
};
export default ViewOwners;
