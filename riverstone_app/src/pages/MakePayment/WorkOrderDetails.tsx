import FullModal from "../../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import { useSelector } from "react-redux";

import moment from "moment";
import TableWithPagination from "../../components/TableWithPagination";

const AccountReceivableDetails = ({ isOpen, setIsOpen }: any) => {
  const bill = useSelector((state: any) => state.bill.billable);

  const headers = [
    { key: "work_order_ref", value: "Id" },
    { key: "work_order_desc", value: "Desc" },
    { key: "amount", value: "Amount" },
    { key: "order_type_id", value: "Type" },
  ];

  const header1 = [
    { key: "ref", value: "Id" },
    { key: "content", value: "Desc" },
    { key: "amount", value: "Amount" },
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
      {bill && (
        <div className="relative flex flex-col items-center justify-center h-full">
          <div className="flex justify-end"></div>

          <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-3/5 bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0 overflow-y-scroll overscroll-contain">
            <div className="flex justify-between w-full">
              <div>
                <h2 className="text-lg font-bold mb-2"> Details</h2>
                <h5 className="text-lg font-bold mb-2">{bill?.group.ref}</h5>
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
              {" "}
              <div className="my-8 flex flex-col gap-3">
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Status</span>
                  <span className="text-[#292D32] text-sm ">
                    {bill.group.status}
                  </span>
                </div>

                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Issue Date</span>
                  <span className="text-[#292D32] text-sm ">
                    {bill.group.created
                      ? moment(bill.group.created).format("ddd DD ,MMM YYYY")
                      : "N/A"}
                  </span>
                </div>

                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Home owner</span>
                  <span className="text-[#292D32] text-sm ">
                    {bill.group.resource.name}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Address</span>
                  <span className="text-[#292D32] text-sm ">
                    {bill.group.resource.address}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Unit No</span>
                  <span className="text-[#292D32] text-sm ">
                    {" "}
                    {bill.group.resource.unit_no}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> City/State</span>
                  <span className="text-[#292D32] text-sm ">
                    {" "}
                    {bill.group.resource.city}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> City/State</span>
                  <span className="text-[#292D32] text-sm ">
                    {" "}
                    {bill.group.resource.state}
                  </span>
                </div>

                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Zone</span>
                  <span className="text-[#292D32] text-sm ">
                    {bill.group.resource.category.name}
                  </span>
                </div>
              </div>
              <h2 className="text-lg font-bold mb-2">Violation</h2>
              <div className="my-8 flex flex-col gap-3">
                <TableWithPagination
                  show={false}
                  data={bill.violation_bill}
                  headers={header1}
                />
              </div>
              <h2 className="text-lg font-bold mb-2">WorkOrder/ACC</h2>
              <div className="my-8 flex flex-col gap-3">
                <TableWithPagination
                  show={false}
                  data={bill.workorder_bill}
                  headers={headers}
                />
              </div>
            </div>
          </form>
        </div>
      )}
    </FullModal>
  );
};
export default AccountReceivableDetails;
