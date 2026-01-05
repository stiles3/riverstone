import FullModal from "../../components/Modal/FullModal";

import { useSelector } from "react-redux";
import TableWithPagination from "../../components/TableWithPagination";
import Filter3 from "../../components/TableWithPagination/Filter3";

const DocDetails = ({ isOpen, setIsOpen }: any) => {
  const files = useSelector((state: any) => state.doc.files);
  const loading = useSelector((state: any) => state.doc.loading);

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
                console.log("ad");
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
              loading={loading}
              headers={headers}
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
    </FullModal>
  );
};
export default DocDetails;
