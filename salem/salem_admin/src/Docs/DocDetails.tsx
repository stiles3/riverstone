import FullModal from "../components/Modal/FullModal";

import { useSelector, useDispatch } from "react-redux";
import TableWithPagination from "../components/TableWithPagination";
import { Dispatch } from "react";
import * as Actions from "../store/actions";
import swal from "sweetalert2";
import { toast } from "react-toastify";
import Filter3 from "../components/TableWithPagination/Filter3";

const DocDetails = ({ isOpen, setIsOpen, setIsOpen2 }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const files = useSelector((state: any) => state.doc.files);
  const loading = useSelector((state: any) => state.doc.loading);
  const controller = useSelector((state: any) => state.auth.controller);

  const headers = [
    { key: "file_name", value: "file" },
    { key: "created", value: "Date Uploaded" },
  ];

  return (
    <FullModal isOpen={isOpen}>
      <div className="relative flex flex-col items-center justify-center h-full">
        <div className="flex justify-end"></div>

        <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-3/5 bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0 overflow-y-scroll overscroll-contain">
          <div className="flex justify-between w-full">
            <h2 className="text-lg font-bold mb-2">Attached files</h2>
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

          <div className="my-8 flex flex-col gap-3">
            <Filter3 />
            <TableWithPagination
              show={false}
              data={files}
              headers={headers}
              loading={loading}
              action={(item: any) => {
                return (
                  <div className="flex gap-2">
                    <a href={item.file} target="_blank">
                      Download
                    </a>
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        dispatch(Actions.selectFile(item));
                        setIsOpen2(true);
                        setIsOpen(false);
                      }}
                    >
                      <span>Edit </span>
                    </div>
                    <div
                      className="flex gap-3 text-red-500 items-center cursor-pointer"
                      onClick={() => {
                        swal
                          .fire({
                            title: "You are about to delete a file",
                            showCancelButton: true,
                            confirmButtonText: "Submit",
                          })
                          .then((result: any) => {
                            if (result.isDismissed) {
                              swal.fire("Process cancelled");
                            } else {
                              if (result.isConfirmed) {
                                dispatch(
                                  Actions.deleteFiles(
                                    controller.id,
                                    item.folder,
                                    item.id,
                                    () => {
                                      toast.success(
                                        "File deletedd successfully",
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
                                          : "an error orccured while deleting file",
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
                              } else {
                                swal.fire("Process Cancelled");
                              }
                            }
                          });
                      }}
                    >
                      <span>Delete </span>
                    </div>
                  </div>
                );
              }}
            />
          </div>
        </form>
      </div>
    </FullModal>
  );
};
export default DocDetails;
