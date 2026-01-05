import { Dispatch } from "react";
import FullModal from "../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import ButtonSmallSolid from "../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import { toast } from "react-toastify";
import { RiDeleteBin6Fill } from "react-icons/ri";
import swal from "sweetalert2";

const VendorInfo = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.event.loading);
  const vendor = useSelector((state: any) => state.event.vendor);

  const onSubmit = (item: any) => {
    dispatch(
      Actions.deleteVendorImage(
        item,
        () => {
          toast.success("YOur image was deleted succesfully", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
          setIsOpen(false);
        },
        (err: any) => {
          toast.warning(
            err.non_field_errors
              ? err.non_field_errors[0]
              : "an error orccured while deleting image",
            {
              position: "top-right",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            }
          );
        }
      )
    );
  };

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
              <div className="w-full flex space-x-3">
                <span className="text-[#758E9D] text-sm "> Address</span>
                <span className="text-[#292D32] text-sm ">
                  {vendor?.address}
                </span>
              </div>
              <div className="w-full flex space-x-3">
                <span className="text-[#758E9D] text-sm "> Description</span>
                <span className="text-[#292D32] text-sm ">
                  {vendor?.description}
                </span>
              </div>
            </div>
            <div className="w-full flex space-x-3 py-3">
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
            <div>
              <div className="font-semibold text-base">Images</div>
              <div className="grid grid-cols-3 gap-3">
                {vendor?.images.length > 0 ? (
                  vendor?.images.map((item: any, idx: any) => {
                    return (
                      <div key={idx} className="rounded-lg relative">
                        <img
                          src={item.image}
                          className="border-[1px] rounded-lg border-sky-600"
                        />
                        <RiDeleteBin6Fill
                          className="text-red-600 absolute right-3 top-3 cursor-pointer"
                          onClick={() => {
                            swal
                              .fire({
                                title: `Do you want to delete this image `,
                                showCancelButton: true,
                                confirmButtonText: "Yes",
                                cancelButtonText: "No",
                              })
                              .then((result: any) => {
                                if (result.isConfirmed) {
                                  onSubmit(item.id);
                                }
                              });
                          }}
                        />
                      </div>
                    );
                  })
                ) : (
                  <div className="py-3">No images yet</div>
                )}
              </div>
            </div>

            <div className="mb-6" />
            <div className="flex flex-col">
              <ButtonSmallSolid
                name={loading ? "Loading..." : "Delete"}
                action={() => {
                  swal
                    .fire({
                      title: `Do you want to remove this vendor`,
                      showCancelButton: true,
                      confirmButtonText: "Yes",
                      cancelButtonText: "No",
                    })
                    .then((result: any) => {
                      if (result.isConfirmed) {
                        dispatch(
                          Actions.deleteVendor(
                            vendor.id,
                            () => {
                              toast.success(
                                "The vendor was removed successfully",
                                {
                                  position: "top-right",
                                  autoClose: 5000,
                                  hideProgressBar: false,
                                  closeOnClick: true,
                                  pauseOnHover: true,
                                  draggable: true,
                                  progress: undefined,
                                }
                              );
                              setIsOpen(false);
                            },
                            (err: any) => {
                              toast.warning(
                                err.non_field_errors
                                  ? err.non_field_errors[0]
                                  : "an error orccured while removing",
                                {
                                  position: "top-right",
                                  autoClose: 5000,
                                  hideProgressBar: false,
                                  closeOnClick: true,
                                  pauseOnHover: true,
                                  draggable: true,
                                  progress: undefined,
                                }
                              );
                            }
                          )
                        );
                      }
                    });
                }}
              />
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
