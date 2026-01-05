import FullModal from "../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import BasicSelectInputSolid from "../components/Inputs/BasicSelectInputSolid";
import { Dispatch, useEffect, useState } from "react";
import * as Actions from "../store/actions";
import { toast } from "react-toastify";
import BasicInputSolid from "../components/Inputs/BasicInputSolid";
import ButtonSmallSolid from "../components/Buttons/ButtonSmallSolid";

const EditWorkOrder = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const work = useSelector((state: any) => state.work.work);
  const loading = useSelector((state: any) => state.work.loading);
  const vendors = useSelector((state: any) => state.event.vendors);
  const statuses = useSelector((state: any) => state.work.statuses);
  const [payload, setPayload] = useState({
    order_status: null,
    due_date: null,
    vendor: null,
  });

  useEffect(() => {
    if (work) {
      setPayload({
        order_status: work.order_status.id,
        due_date: work.due_date,
        vendor: work.vendor.id,
      });
    }
  }, [work]);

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
      {work && (
        <div className="relative flex flex-col items-center justify-center h-full">
          <div className="flex justify-end"></div>

          <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-3/5 bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0 overflow-y-scroll overscroll-contain">
            <div className="flex justify-between w-full">
              <div>
                <h2 className="text-lg font-bold mb-2">Work Order Details</h2>
                <h5 className="text-lg font-bold mb-2">{work?.id}</h5>
              </div>
              <button
                className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-base text-red-600 hover:text-gray-700 focus:outline-none z-50"
                onClick={(e) => {
                  e.preventDefault();

                  setIsOpen(false);
                  setPayload({
                    order_status: null,
                    due_date: null,
                    vendor: null,
                  });
                }}
              >
                close
              </button>
            </div>
            <div className="overflow-y-auto max-h-[450px]">
              <div className="my-8 flex flex-col gap-3">
                <div className="w-3/4 flex justify-between">
                  <BasicSelectInputSolid
                    value={payload.order_status || work.order_status}
                    label="Status"
                    onChange={(e: any) => {
                      setPayload({ ...payload, order_status: e.target.value });
                    }}
                  >
                    {" "}
                    {statuses.map((item: any) => {
                      return <option value={item.id}>{item.title}</option>;
                    })}
                  </BasicSelectInputSolid>
                </div>

                <div className="w-3/4 flex justify-between">
                  <span className="text-[#292D32] text-sm ">
                    <BasicInputSolid
                      type="date"
                      label="Due Date"
                      value={payload.due_date}
                      onChange={(e: any) => {
                        setPayload({ ...payload, due_date: e.target.value });
                      }}
                    />
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <BasicSelectInputSolid
                    value={payload.vendor}
                    label="Vendor"
                    onChange={(e: any) => {
                      setPayload({ ...payload, vendor: e.target.value });
                    }}
                  >
                    {" "}
                    {vendors &&
                      vendors.results.map((item: any) => {
                        return <option value={item.id}>{item.name}</option>;
                      })}
                  </BasicSelectInputSolid>
                </div>
                <ButtonSmallSolid
                  name={loading ? "Loading" : "Update work order"}
                  action={() => {
                    dispatch(
                      Actions.editWorkOrder(
                        payload,
                        work.resource.company,
                        work.id,
                        () => {
                          toast.success(
                            "Work order status updated succesfully",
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
                              : "an error orccured while updating work order status",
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
                  }}
                />
              </div>
            </div>
          </form>
        </div>
      )}
    </FullModal>
  );
};
export default EditWorkOrder;
