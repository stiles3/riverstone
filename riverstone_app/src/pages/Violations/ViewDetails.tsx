import FullModal from "../../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import { useSelector } from "react-redux";

import moment from "moment";
import TableWithPagination from "../../components/TableWithPagination";

const ViewDetails = ({ isOpen, setIsOpen }: any) => {
  const violation = useSelector((state: any) => state.violation.violation);
  const attaches = useSelector((state: any) => state.violation.attaches);

  const headers2 = [
    { key: "content", value: "File" },
    { key: "created", value: "Date uploaded" },
    { key: "user.fullname", value: "Uploaded by" },
  ];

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
      {violation && (
        <div className="relative flex flex-col items-center justify-center h-full">
          <div className="flex justify-end"></div>

          <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-3/5 bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0 overflow-y-scroll overscroll-contain">
            <div>
              <div>
                <h2 className="text-lg font-bold mb-2">Violation Details</h2>
                <h5 className="text-lg font-bold mb-2">{violation?.ref}</h5>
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
            <div className="overflow-y-auto max-h-[450px]">
              <div className="my-8 flex flex-col gap-3">
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Issue Date</span>
                  <span className="text-[#292D32] text-sm ">
                    {violation.created
                      ? moment(violation.created).format("ddd DD ,MMM YYYY")
                      : "N/A"}
                  </span>
                </div>

                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Description</span>
                  <span className="text-[#292D32] text-sm ">
                    {violation.content}
                  </span>
                </div>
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
            </div>
          </form>
        </div>
      )}
    </FullModal>
  );
};
export default ViewDetails;
