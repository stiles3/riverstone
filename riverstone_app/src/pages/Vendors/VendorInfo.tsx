import FullModal from "../../components/Modal/FullModal";
import { useEffect, useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import ButtonSmallText from "../../components/Buttons/ButtonSmallText";
import { useSelector } from "react-redux";

const VendorInfo = ({ isOpen, setIsOpen }: any) => {
  const vendor = useSelector((state: any) => state.event.vendor);
  const [x, setX] = useState<any>();

  useEffect(() => {
    if (vendor) {
      setX(vendor.images.length > 0 ? vendor.images[0] : null);
    }
  }, [vendor]);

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

        <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[700px] xl:w-[700px] bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0">
          <div className="flex justify-between w-full">
            <div>
              <h2 className="text-lg font-bold mb-2">
                Vendor Information({vendor?.name})
              </h2>
            </div>

            <button
              className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-base text-red-600 hover:text-gray-700 focus:outline-none z-50"
              onClick={(e) => {
                e.preventDefault();

                setIsOpen(false);
              }}
            >
              close
            </button>
          </div>

          <div className="my-4 overflow-y-auto max-h-[450px]">
            <div className="my-8 grid grid-cols-2 gap-3">
              <div className="w-full flex space-x-3">
                <span className="text-[#758E9D] text-sm "> Email</span>
                <span className="text-[#292D32] text-sm ">{vendor?.email}</span>
              </div>
              <div className="w-full flex space-x-3">
                <span className="text-[#758E9D] text-sm "> Email</span>
                <span className="text-[#292D32] text-sm ">{vendor?.phone}</span>
              </div>
              <div className="w-full col-span-2 flex space-x-3">
                <span className="text-[#758E9D] text-sm "> Address</span>
                <span className="text-[#292D32] text-sm ">
                  {vendor?.address}
                </span>
              </div>
              <div className="w-full col-span-2 flex space-x-3">
                <span className="text-[#758E9D] text-sm "> Description</span>
                <span className="text-[#292D32] text-sm ">
                  {vendor?.description}
                </span>
              </div>
              <div className="w-full col-span-2 flex space-x-3">
                <span className="text-[#758E9D] text-sm "> Categories</span>
                <span className="text-[#292D32] text-sm ">
                  <ul>
                    {vendor?.categories.map((item: any, idx: any) => {
                      return (
                        <li className="capitalize" key={idx}>
                          ø {item.name}
                        </li>
                      );
                    })}
                  </ul>
                </span>
              </div>
            </div>
            <div>
              <div className="font-semibold text-base">Images</div>
              <div className="w-full">
                {vendor?.images.length > 0 ? (
                  <div className="flex flex-col h-72 w-3/5 mx-auto">
                    <div
                      style={{
                        transition: "all .2s ease-in-out",
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "cover",
                        backgroundPosition: "50% 50%",
                        backgroundImage: `url(${x?.image})`,
                      }}
                      className={`w-full h-full md:hover:scale-[2.0] transition-transform `}
                    >
                      {" "}
                    </div>
                    <div className="flex space-x-3 my-3 overflow-x-scroll h-16">
                      {vendor.images.map((i: any) => {
                        return (
                          <div
                            onClick={() => {
                              setX(i);
                            }}
                          >
                            <img
                              src={i.image}
                              width={60}
                              className="rounded-md"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="py-3">No images yet</div>
                )}
              </div>
            </div>

            <div className="mb-6" />
            <div className="flex flex-col">
              <div className="mb-3" />
              <ButtonSmallText
                name="Cancel"
                action={() => {
                  setIsOpen(false);
                }}
              />
            </div>
          </div>
        </form>
      </div>
    </FullModal>
  );
};
export default VendorInfo;
