import { Dispatch, useState, useEffect } from "react";
import Container from "../../components/Container";
import { BiSolidChevronsLeft, BiSolidChevronsRight } from "react-icons/bi";
import { FaEnvelope } from "react-icons/fa6";
import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import VendorInfo from "./VendorInfo";
import Filter from "../../components/TableWithPagination/Filter";
import { FaPhoneAlt } from "react-icons/fa";

function getPageNumberFromUrl(url: any) {
  const searchParams: any = new URLSearchParams(new URL(url).search);
  const offset = parseInt(searchParams.get("offset")) || 0;
  const limit = parseInt(searchParams.get("limit")) || 20; // Assuming a default limit of 20 items per page

  const pageNumber = Math.floor(offset / limit) + 1;
  return pageNumber;
}
const Vendors = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const [x, setX] = useState<any>({});
  const vendors = useSelector((state: any) => state.event.vendors);
  const loading = useSelector((state: any) => state.event.loading);

  const [isOpen4, setIsOpen4] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(vendors ? vendors.results.length / 20 : 0);
  //const startIndex = (currentPage - 1) * itemsPerPage;
  //const endIndex = startIndex + itemsPerPage;

  const handleChangePage = (e: any, page: any) => {
    e.preventDefault();
    setCurrentPage(page);
  };

  useEffect(() => {
    if (vendors) {
      for (const ven of vendors.results) {
        setX({
          ...x,
          [ven.id]: ven.images.length > 0 ? ven.images[0] : null,
        });
      }
    }
  }, [vendors]);

  return (
    <div>
      <Header
        title={"Market Place"}
        desc={
          "Streamline the process of vendor and visitor check-ins, enhancing security and maintaining an organized record of community visits"
        }
        rightComponent={() => <></>}
      ></Header>
      <VendorInfo isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <Filter filter={"vendor"} />
          {loading ? (
            <div className="w-full flex justify-center items-center">
              <img width={300} src="/loader.gif" />
            </div>
          ) : (
            <>
              {" "}
              <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-2 gap-7">
                {vendors?.results.map((ven: any) => {
                  return (
                    <div className="shadow">
                      <div className="flex flex-col px-4 py-2">
                        {/*  <div className=" text-[#108b0c50] top-2 left-3 text-xs font-medium italic ">
                      Newly Added
                    </div> */}
                        <span className="text-lg text-black font-bold capitalize">
                          {ven.name}
                        </span>
                        <div className="flex py-2">
                          {ven?.categories.map((cat: any) => {
                            return (
                              <div className="text-xs border-[1px] rounded-md px-2 flex items-center h-5  border-[#00052150]   font-lighter text-[#00052150]">
                                {cat.name}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      <div className="  h-[530px] flex flex-col overflow-hidden bg-white shadow-md cursor-pointer translate-z-0 no-underline text-current relative rounded-b-lg">
                        <div
                          style={{
                            transition: "all .2s ease-in-out",
                            backgroundRepeat: "no-repeat",
                            backgroundSize: "cover",
                            backgroundPosition: "50% 50%",
                            backgroundImage: `url(${x[ven.id]?.image})`,
                          }}
                          className=" w-full h-full hover:scale-110 transition-transform absolute"
                        >
                          {" "}
                        </div>
                        <div
                          className="mt-auto z-20 pt-7 pb-4 pl-4 pr-4 text-white text-left "
                          style={{
                            background:
                              "linear-gradient(180deg,#fafafa 98px,#fafafa)",
                          }}
                        >
                          <div className="flex space-x-3 my-3 overflow-x-scroll">
                            {ven.images.map((i: any) => {
                              return (
                                <div
                                  onClick={() => {
                                    setX({ ...x, [ven.id]: i });
                                  }}
                                >
                                  <img
                                    src={i.image}
                                    width={60}
                                    className="rounded-md"
                                  />
                                </div>
                              );
                            })}
                          </div>
                          <div className="flex flex-col space-y-2 py-3">
                            <span className="text-xs text-[#00052180] font-lighter">
                              {ven.description}
                            </span>
                            <div className="flex space-x-3 text-sm text-[#00052165] items-center">
                              <FaEnvelope />
                              <span className="font-medium">{ven.email}</span>
                            </div>
                            <div className="flex space-x-3 text-sm text-[#00052165] items-center">
                              <FaPhoneAlt />
                              <span className="font-medium">{ven.phone}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 flex justify-center items-center">
                {vendors?.previous && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      dispatch(
                        Actions.loadVendors("", "", vendors && vendors.previous)
                      );
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-2 mx-1 border rounded "bg-white text-gray-700"
              }`}
                  >
                    {" "}
                    <BiSolidChevronsLeft />{" "}
                  </button>
                )}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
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
                  )
                )}
                {vendors?.next && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      dispatch(
                        Actions.loadVendors("", "", vendors && vendors.next)
                      );
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-2 mx-1 border rounded bg-white text-gray-700
              }`}
                  >
                    <BiSolidChevronsRight />
                  </button>
                )}
                <div className="ml-5">
                  {vendors?.next
                    ? `Page ${getPageNumberFromUrl(vendors.next) - 1}`
                    : "Page 1"}
                </div>
              </div>
            </>
          )}
        </Container>
      </div>
    </div>
  );
};
export default Vendors;
