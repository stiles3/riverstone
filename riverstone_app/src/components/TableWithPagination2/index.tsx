import { useState } from "react";
import moment from "moment";
import { formatCurrency } from "../../utils/Helpers";
import Empty from "../../utils/Empty";
import { useNavigate } from "react-router-dom";
import { BiSolidChevronsLeft, BiSolidChevronsRight } from "react-icons/bi";

function getPageNumberFromUrl(url: any) {
  const searchParams: any = new URLSearchParams(new URL(url).search);
  const offset = parseInt(searchParams.get("offset")) || 0;
  const limit = parseInt(searchParams.get("limit")) || 20; // Assuming a default limit of 20 items per page

  const pageNumber = Math.floor(offset / limit) + 1;
  return pageNumber;
}
const TableWithPagination = ({
  data,
  itemsPerPage = 5,
  headers,
  title,
  show = true,
  action = () => {},
  path = "",
  prev,
  next,
  nextAction,
  prevAction,
  loading = false,
  position = "right",
}: any) => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const handleChangePage = (e: any, page: any) => {
    e.preventDefault();
    setCurrentPage(page);
  };
  const renderTableCell = (item: any, header: string) => {
    // Split the header by dots to handle nested properties
    const keys = header.split(".");

    // Use reduce to traverse the nested structure
    const nestedValue = keys.reduce((obj: any, key: string) => {
      if (obj && obj[key] !== undefined) {
        return obj[key];
      } else {
        return "";
      }
    }, item);

    return nestedValue || "";
  };

  const formatData = (item: any, header: any) => {
    let data = renderTableCell(item, header);
    if (
      header.includes("date") ||
      header.includes("created") ||
      header.includes("time")
    ) {
      data = moment(data).format("ddd DD ,MMM ...");
    } else if (header.includes("amount")) {
      data = formatCurrency(data);
    } else if (header === "id") {
      data = data.substring(0, 7) + "......";
    } else if (data === "fb364b27-e471-4426-a6b2-f557a50e425e") {
      data = "WORK ORDER";
    } else if (data === "1c133804-3264-43b2-a2c3-02a05c87c205") {
      data = "ACC REQUEST";
    } else if (header.includes("desc")) {
      data = data.substring(0, 18) + "...";
    } else if (header.includes("status")) {
      if (data === "Pending" || data === "PENDING" || data === "UNPAID") {
        data = (
          <li className="bg-[#FDEFBC]  rounded-md px-2 py-1 text-[#9A7800] text-xs w-fit">
            {data}
          </li>
        );
      } else if (data === "S") {
        console.log(data === "S");
        data = (
          <li className="bg-[#d1ffca] rounded-md px-2 py-1 text-[#688264] text-xs w-fit">
            SUCCESS
          </li>
        );
      } else if (data === "1") {
        data = (
          <li className="bg-[#d1ffca] rounded-md px-2 py-1 text-[#688264] text-xs w-fit">
            Active
          </li>
        );
      } else if (data === "In progress") {
        data = (
          <li className="bg-[#bcfde7] rounded-md px-2 py-1 text-[#557268] text-xs w-fit">
            {data}
          </li>
        );
      } else if (data === "	Under Assessment" || data === "AWAITING_APPROVAL") {
        data = (
          <li className="bg-[#fbde75] rounded-md px-2 py-1 text-[#88783e] text-xs w-fit">
            {data}
          </li>
        );
      } else if (data === "Rejected") {
        data = (
          <li className="bg-[#ff3f3f] rounded-md px-2 py-1 text-[#682a2a] text-xs w-fit">
            {data}
          </li>
        );
      } else if (data === "F") {
        data = (
          <li className="bg-[#ff3f3f] rounded-md px-2 py-1 text-[#682a2a] text-xs w-fit">
            {"FAILED"}
          </li>
        );
      } else if (data === "Hold" || "INTIATED") {
        data = (
          <li className="bg-[#bfbcfd] rounded-md px-2 py-1 text-[#413f56] text-xs w-fit">
            {data}
          </li>
        );
      } else if (data === "Completed") {
        data = (
          <li className="bg-[#79ff64] rounded-md px-2 py-1 text-[#275520] text-xs w-fit">
            {data}
          </li>
        );
      } else if (data === "Approved" || data === "APPROVED") {
        data = (
          <li className="bg-[#d1ffca] rounded-md px-2 py-1 text-[#688264] text-xs w-fit">
            {data}
          </li>
        );
      } else if (data === "Closed") {
        data = (
          <li className="bg-[#ff7b7b] rounded-md px-2 py-1 text-[#8d4343] text-xs w-fit">
            {data}
          </li>
        );
      } else if (data === "0" || data === "NOT_APPROVED") {
        data = (
          <li className="bg-[#ff7b7b] rounded-md px-2 py-1 text-[#8d4343] text-xs w-fit">
            Not Active
          </li>
        );
      }
    } else if (header.includes("tx_type")) {
      if (data === "c") {
        data = (
          <span className="rounded-md px-2 py-1 text-[#688264] text-base font-semibold w-fit">
            Credit
          </span>
        );
      } else if (data === "d") {
        data = (
          <span className="rounded-md px-2 py-1 text-[#ff3f3f] text-base font-semibold w-fit">
            Debit
          </span>
        );
      } else if (data === "sw") {
        data = (
          <span className="rounded-md px-2 py-1 text-[#ff3f3f] text-base font-semibold w-fit">
            SYSTEM
          </span>
        );
      }
    }
    return data;
  };
  return (
    <div className="flex flex-col max-w-[100vw] ">
      {show && (
        <div className="my-3 flex justify-between">
          <span className="text-base font-medium">{title}</span>
          <span
            className="font-normal text-[#395261] cursor-pointer"
            onClick={() => {
              navigate(path);
            }}
          >
            See all
          </span>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full divide-y rounded-lg divide-gray-200 border-[1px] border-[#DADCE0]">
          <thead className="bg-gray-50">
            <tr>
              {position === "left" && (
                <th className="px-6 py-3 text-left rounded-lg text-base font-medium text-[#171717] uppercase tracking-wider"></th>
              )}
              {data.length > 0 ? (
                headers.map((head: any, idx: any) => {
                  return (
                    <th
                      key={idx}
                      className="px-6 py-3 text-left rounded-lg text-base font-medium text-[#171717] uppercase tracking-wider"
                    >
                      {head.value}
                    </th>
                  );
                })
              ) : (
                <></>
              )}
              {position === "right" && (
                <th className="px-6 py-3 text-left rounded-lg text-base font-medium text-[#171717] uppercase tracking-wider"></th>
              )}
              {/* Add more table headers here */}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <div className="w-full flex justify-center items-center">
                <img width={300} src="/loader.gif" />
              </div>
            ) : data.length > 0 ? (
              data.slice(startIndex, endIndex).map((item: any, index: any) => (
                <tr
                  key={index}
                  className={index % 2 === 0 ? "bg-white" : "bg-[#D7E9F3]"}
                >
                  {position === "left" && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      {action(item)}
                    </td>
                  )}
                  {headers.map((head: any) => {
                    return (
                      <td className="px-6 py-4 whitespace-nowrap">
                        {renderTableCell(item, head.key)
                          ? formatData(item, head.key)
                          : "N/A"}
                      </td>
                    );
                  })}
                  {position === "right" && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      {action(item)}
                    </td>
                  )}
                  {/* Add more table data cells here */}
                </tr>
              ))
            ) : (
              <Empty />
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex justify-center items-center">
        {prev && (
          <button
            onClick={(e) => {
              e.preventDefault();
              prevAction();
              setCurrentPage(1);
            }}
            className={`px-4 py-2 mx-1 border rounded "bg-white text-gray-700"
              }`}
          >
            {" "}
            <BiSolidChevronsLeft />{" "}
          </button>
        )}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={(e) => handleChangePage(e, page)}
            className={`px-4 py-2 mx-1 border rounded ${
              page === currentPage
                ? "bg-blue-500 text-white"
                : "bg-white text-gray-700"
            }`}
          >
            {page}
          </button>
        ))}
        {next && (
          <button
            onClick={(e) => {
              e.preventDefault();
              nextAction();
              setCurrentPage(1);
            }}
            className={`px-4 py-2 mx-1 border rounded bg-white text-gray-700
              }`}
          >
            <BiSolidChevronsRight />
          </button>
        )}
        <div className="ml-5">
          {next ? `Page ${getPageNumberFromUrl(next) - 1}` : "Page 1"}
        </div>
      </div>
    </div>
  );
};

export default TableWithPagination;
