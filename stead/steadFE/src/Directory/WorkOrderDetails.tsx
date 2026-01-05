import FullModal from "../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import { useSelector } from "react-redux";

import moment from "moment";
import TableWithPagination from "../components/TableWithPagination";

const WorkOrderDetails = ({ isOpen, setIsOpen }: any) => {
  const work = useSelector((state: any) => state.work.work);
  const user = useSelector((state: any) => state.auth.user);
  const comments = useSelector((state: any) => state.work.comments);

  const headers = [
    { key: "created", value: "Date" },
    { key: "content", value: "Note" },
  ];
  /*   const headers2 = [
    { key: "created", value: "Date" },
    { key: "content", value: "Note" },
  ]; */
  const handleDownload = async (fileUrl: any, fileName: any) => {
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();

      // Create a temporary URL for the blob
      const url = window.URL.createObjectURL(blob);

      // Create a link element and trigger the download
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      link.click();

      // Clean up by revoking the URL
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading file:", error);
    }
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
      {work && (
        <div className="relative flex flex-col items-center justify-center h-full">
          <div className="flex justify-end"></div>

          <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-3/5 bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0 overflow-y-scroll overscroll-contain">
            <h2 className="text-lg font-bold mb-2">Work Order Details</h2>
            <h5 className="text-lg font-bold mb-2">{work?.id}</h5>

            <div className="my-8 flex flex-col gap-3">
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> Contact</span>
                <span className="text-[#292D32] text-sm ">
                  {user?.fullname}
                </span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> Status</span>
                <span className="text-[#292D32] text-sm ">{"Contact"}</span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> Due Date</span>
                <span className="text-[#292D32] text-sm ">
                  {work.due_date
                    ? moment(work.due_date).format("ddd DD ,MMM YYYY")
                    : "N/A"}
                </span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> Follow up Date</span>
                <span className="text-[#292D32] text-sm ">
                  {work.due_date
                    ? moment(work.due_date).format("ddd DD ,MMM YYYY")
                    : "N/A"}
                </span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> Email</span>
                <span className="text-[#292D32] text-sm ">
                  {work.vendor.name ? work.vendor.email : "N/A"}
                </span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> Phone</span>
                <span className="text-[#292D32] text-sm ">
                  {work.vendor.name ? work.vendor.phone : "N/A"}
                </span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> Vendor</span>
                <span className="text-[#292D32] text-sm ">
                  {work.vendor.name ? work.vendor.name : "N/A"}
                </span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> Description</span>
                <span className="text-[#292D32] text-sm ">{work.desc}</span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> Address</span>
                <span className="text-[#292D32] text-sm ">
                  {work.vendor.name ? work.vendor.address : "N/A"}
                </span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> City/State</span>
                <span className="text-[#292D32] text-sm ">{"Contact"}</span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> Zip</span>
                <span className="text-[#292D32] text-sm ">{"Contact"}</span>
              </div>
            </div>
            <h2 className="text-lg font-bold mb-2">Work order notes</h2>
            <div className="my-8 flex flex-col gap-3">
              <TableWithPagination
                show={false}
                data={comments}
                headers={headers}
              />
            </div>
            <h2 className="text-lg font-bold mb-2">Attached files</h2>
            <div className="my-8 flex flex-col gap-3">
              <TableWithPagination
                show={false}
                data={comments}
                headers={headers}
                action={(item: any) => {
                  return (
                    <span
                      onClick={() => {
                        handleDownload(item.file, "download");
                      }}
                    >
                      {}
                    </span>
                  );
                }}
              />
            </div>
          </form>
        </div>
      )}
    </FullModal>
  );
};
export default WorkOrderDetails;
