import FullModal from "../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import { useSelector } from "react-redux";

import moment from "moment";
import TableWithPagination from "../components/TableWithPagination";
import { useEffect, useState } from "react";
import ButtonSmallSolid from "../components/Buttons/ButtonSmallSolid";

const WorkOrderDetails = ({ isOpen, setIsOpen, setIsOpen2 }: any) => {
  const work = useSelector((state: any) => state.work.work);
  const comments = useSelector((state: any) => state.work.comments);
  const attaches = useSelector((state: any) => state.work.attaches);
  const [status, setStatus] = useState<any>(null);

  const headers = [
    { key: "created", value: "Date" },
    { key: "content", value: "Note" },
  ];
  const headers2 = [
    { key: "content", value: "File" },
    { key: "created", value: "Date uploaded" },
    { key: "user?.fullname", value: "Uploaded by" },
  ];

  useEffect(() => {
    if (work) {
      setStatus(work.order_status.id);
      console.log(status);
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
                  setStatus(null);
                }}
              >
                close
              </button>
            </div>
            <div className="overflow-y-auto max-h-[450px]">
              <div className="my-8 flex flex-col gap-3">
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Status</span>
                  <span className="text-[#292D32] text-sm ">
                    {work.order_status.title}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Issue Date</span>
                  <span className="text-[#292D32] text-sm ">
                    {work.created
                      ? moment(work.created).format("ddd DD ,MMM YYYY")
                      : "N/A"}
                  </span>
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
                  <span className="text-[#758E9D] text-sm ">House name</span>
                  <span className="text-[#292D32] text-sm ">
                    {work.resource ? work.resource.name : "N/A"}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm ">House address</span>
                  <span className="text-[#292D32] text-sm ">
                    {work.resource ? work.resource.address : "N/A"}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm ">Vendor Phone</span>
                  <span className="text-[#292D32] text-sm ">
                    {work.vendor.name ? work.vendor.phone : "N/A"}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm ">Vendor Email</span>
                  <span className="text-[#292D32] text-sm ">
                    {work.vendor.name ? work.vendor.email : "N/A"}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm ">Vendor Phone</span>
                  <span className="text-[#292D32] text-sm ">
                    {work.vendor.name ? work.vendor.phone : "N/A"}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Vendor Name</span>
                  <span className="text-[#292D32] text-sm ">
                    {work.vendor.name ? work.vendor.name : "N/A"}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Description</span>
                  <span className="text-[#292D32] text-sm ">{work.desc}</span>
                </div>
              </div>
              <h2 className="text-lg font-bold mb-2">Notes</h2>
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
                  data={attaches}
                  headers={headers2}
                  action={(item: any) => {
                    return (
                      <a href={item.file} target="_blank">
                        Download
                      </a>
                    );
                  }}
                />
              </div>
              <ButtonSmallSolid
                name="Generate Invoice"
                action={() => {
                  setIsOpen(false);
                  setIsOpen2(true);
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
