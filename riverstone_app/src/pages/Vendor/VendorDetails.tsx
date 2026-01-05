import FullModal from "../../components/Modal/FullModal";

import { useSelector } from "react-redux";

import moment from "moment";
import TableWithPagination from "../../components/TableWithPagination";

const VendorDetails = ({ isOpen, setIsOpen }: any) => {
  const attaches = useSelector((state: any) => state.event.attaches);
  const vendorCheckin = useSelector((state: any) => state.event.vendorCheckin);
  const guests = useSelector((state: any) => state.event.guests);

  const headers = [
    { key: "full_name", value: "Fullname" },
    { key: "email", value: "Email" },
    { key: "phone", value: "Phone" },
  ];
  const headers2 = [
    { key: "content", value: "File" },
    { key: "created", value: "Date uploaded" },
    { key: "user.fullname", value: "Uploaded by" },
  ];

  return (
    <FullModal isOpen={isOpen}>
      {vendorCheckin && (
        <div className="relative flex flex-col items-center justify-center h-full">
          <div className="flex justify-end"></div>

          <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-3/5 bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0 overflow-y-scroll overscroll-contain">
            <div className="flex justify-between w-full">
              <div>
                <h2 className="text-lg font-bold mb-2">
                  Vendor Check-in Details
                </h2>
                <h5 className="text-lg font-bold mb-2">{vendorCheckin?.ref}</h5>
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

            <div className="my-8 flex flex-col gap-3">
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm ">Purpose</span>
                <span className="text-[#292D32] text-sm ">
                  {vendorCheckin.title}
                </span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> Description</span>
                <span className="text-[#292D32] text-sm ">
                  {vendorCheckin.desc}
                </span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> Entry time</span>
                <span className="text-[#292D32] text-sm ">
                  {vendorCheckin.start_time
                    ? moment(vendorCheckin.start_time).format(
                        "ddd DD ,MMM YYYY"
                      )
                    : "N/A"}
                </span>
              </div>
              <div className="w-2/4 flex justify-between">
                <span className="text-[#758E9D] text-sm "> Exit time</span>
                <span className="text-[#292D32] text-sm ">
                  {vendorCheckin.end_time
                    ? moment(vendorCheckin.end_time).format("ddd DD ,MMM YYYY")
                    : "N/A"}
                </span>
              </div>
            </div>
            <h2 className="text-lg font-bold mb-2">Work order notes</h2>
            <div className="my-8 flex flex-col gap-3">
              <TableWithPagination
                show={false}
                data={guests}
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
          </form>
        </div>
      )}
    </FullModal>
  );
};
export default VendorDetails;
