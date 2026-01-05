import FullModal from "../../components/Modal/FullModal";
import swal from "sweetalert2";
import { AiOutlineClose } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "react";
import moment from "moment";
import * as Actions from "../../store/actions";
import { toast } from "react-toastify";
import { formatCurrency } from "../../utils/Helpers";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";

const InvoiceDetails = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const controller = useSelector((state: any) => state.auth.controller);
  const invoice = useSelector((state: any) => state.invoice.invoice);
  const loading = useSelector((state: any) => state.invoice.loading);

  const onSubmit = (value: any, status: any) => {
    dispatch(
      Actions.statusInvoice(
        {
          approval_comment: value,
          invoice_id: invoice.id,
          status,
          controller_id: controller.id,
        },
        () => {
          toast.success(
            `Invoice ${invoice.ref} status was updated successfully`,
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
              : "an error orccured while updating invoice status",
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
          console.log("ad");
          setIsOpen(false);
        }}
      >
        <AiOutlineClose size={24} />
      </button>
      {invoice && (
        <div className="relative flex flex-col items-center justify-center h-full">
          <div className="flex justify-end"></div>

          <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-3/6 bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0 overflow-y-scroll overscroll-contain">
            <div className="flex justify-between w-full">
              <div>
                <h2 className="text-lg font-bold mb-2">Invoice ID</h2>
                <h5 className="text-lg font-bold mb-2">{invoice?.ref}</h5>
              </div>
              <button
                className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-base text-red-600 hover:text-gray-700 focus:outline-none z-50"
                onClick={(e) => {
                  e.preventDefault();
                  console.log("ad");
                  setIsOpen(false);
                }}
              >
                close
              </button>
            </div>

            <div className="my-8 grid grid-cols-2 gap-3">
              <div className="flex flex-col">
                <span className="font-medium text-sm">Billed from:</span>
                <span className="font-semibold text-base">
                  {invoice.invoice_from}
                </span>
                {/*     <p className="font-light text-xs">2118 Thornridge Cir. Syracuse, Connecticut 35624</p> */}
              </div>
              <div className="flex flex-col">
                <span className="font-medium text-sm">Billed to:</span>
                <span className="font-semibold text-base">
                  {invoice.resource.name}
                </span>
                <p className="font-light text-xs">{invoice.resource.address}</p>
              </div>
            </div>
            <div className="my-8 flex flex-col gap-3">
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] font-bold  text-sm ">
                  {" "}
                  Amount
                </span>
                <span className="text-[#292D32] text-sm ">
                  {formatCurrency(invoice.total_amount)}
                </span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] font-bold text-sm ">
                  {" "}
                  Description
                </span>
                <span className="text-[#292D32] text-sm ">
                  {invoice.comment}
                </span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] font-bold text-sm "> File</span>
                <span className="text-[#292D32] text-sm cursor-pointer">
                  <a href={invoice.file} target="_blank">
                    Download
                  </a>
                </span>
              </div>

              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] font-bold text-sm ">
                  {" "}
                  Issue Date
                </span>
                <span className="text-[#292D32] text-sm ">
                  {invoice.created
                    ? moment(invoice.created).format("ddd DD ,MMM YYYY")
                    : "N/A"}
                </span>
              </div>
              {invoice.status === "APPROVED" && (
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] font-bold text-sm ">
                    Approval Comment
                  </span>
                  <span className="text-[#292D32] text-sm ">
                    {invoice.approval_comment}
                  </span>
                </div>
              )}
            </div>
            {invoice.status !== "APPROVED" && (
              <div className="flex flex-col">
                <ButtonSmallSolid
                  name={loading ? "Loading..." : "Approve Invoice"}
                  action={() => {
                    swal
                      .fire({
                        title: "You are about to approve an invoice",
                        input: "textarea",
                        inputPlaceholder: "Approval comment",
                        showCancelButton: true,
                        confirmButtonText: "Submit",
                      })
                      .then((result: any) => {
                        if (result.isDismissed) {
                          swal.fire("Process cancelled");
                        } else {
                          if (result.isConfirmed && result.value) {
                            console.log(result);
                            onSubmit(result.value, "APPROVED");
                          } else {
                            swal.fire("Add an approval message");
                          }
                        }
                      });
                  }}
                />
                <div className="mb-3" />

                <ButtonSmallSolid
                  name={loading ? "Loading..." : "Decline Invoice"}
                  action={() => {
                    swal
                      .fire({
                        title: "You are about to decline an invoice",
                        input: "textarea",
                        inputPlaceholder: "Decline comment...",
                        showCancelButton: true,
                        confirmButtonText: "Submit",
                      })
                      .then((result: any) => {
                        if (result.isDismissed) {
                          swal.fire("Process cancelled");
                        } else {
                          if (result.isConfirmed && result.value) {
                            console.log(result);
                            onSubmit(result.value, "NOT_APPROVED");
                          } else {
                            swal.fire("Add a decline message");
                          }
                        }
                      });
                  }}
                />
              </div>
            )}
          </form>
        </div>
      )}
    </FullModal>
  );
};
export default InvoiceDetails;
