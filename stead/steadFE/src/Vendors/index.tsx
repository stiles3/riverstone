import { Dispatch, useState } from "react";
import ButtonSmallOutlinePadSmall from "../components/Buttons/ButtonSmallOutlinePadSmall";
import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import AddVendor from "./AddVendor";
import { AiOutlineEdit } from "react-icons/ai";
import EditVendor from "./EditVendor";

const Vendors = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const vendors = useSelector((state: any) => state.event.vendors);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);

  const headers = [
    { key: "name", value: "Name" },
    { key: "address", value: "Address" },
    { key: "email", value: "Email" },
    { key: "phone", value: "Phone" },
  ];

  return (
    <div>
      <Header
        title={"Vendors"}
        desc={
          "Streamline the process of vendor and visitor check-ins, enhancing security and maintaining an organized record of community visits"
        }
        rightComponent={() => (
          <ButtonSmallOutlinePadSmall
            name="Add vendor +"
            action={() => {
              setIsOpen(true);
            }}
          />
        )}
      ></Header>
      <AddVendor isOpen={isOpen} setIsOpen={setIsOpen} />
      <EditVendor isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <div className="mt-28">
        <Container>
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={vendors ? vendors.results : []}
              itemsPerPage={20}
              headers={headers}
              title={"Transactions"}
              show={false}
              action={(item: any) => {
                return (
                  <div className="flex text-sm gap-5">
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        dispatch(Actions.selectVendor(item));
                        setIsOpen2(true);
                      }}
                    >
                      <AiOutlineEdit className="text-2xl" />
                      <span>Edit </span>
                    </div>
                    {/* 
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        setWorkOrder(item);
                        setIsOpen2(true);
                      }}
                    >
                      <img src={comment} />
                      <span>Add Guest </span>
                    </div>
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        setWorkOrder(item);
                        setIsOpen3(true);
                      }}
                    >
                      <img src={attachment} />
                      <span>Add Attachment </span>
                    </div> */}
                  </div>
                );
              }}
            />
          </div>
        </Container>
      </div>
    </div>
  );
};
export default Vendors;
