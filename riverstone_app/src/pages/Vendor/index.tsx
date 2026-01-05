import { Dispatch, useState } from "react";
import ButtonSmallOutlinePadSmall from "../../components/Buttons/ButtonSmallOutlinePadSmall";
import Container from "../../components/Container";
import TableWithPagination from "../../components/TableWithPagination";

import Header from "@/pages/Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import attachment from "../assets/attachment.svg";
import comment from "../assets/comment.svg";
import eye from "../assets/eye.svg";
import AddVendorCheckin from "./AddVendorCheckin";
import AddGuest from "./AddGuest";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./VendorDetails";

const Vendor = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const vendorCheckins = useSelector(
    (state: any) => state.event.vendorCheckins
  );
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "ref", value: "ID" },
    { key: "title", value: "Note" },
    { key: "start_time", value: "Entry time" },
    { key: "end_time", value: "Exit time" },
    { key: "status", value: "Status" },
  ];
  const setWorkOrder = (checkin: any) => {
    dispatch(Actions.selectVendorCheckin(checkin));
    dispatch(Actions.loadEventGuests(checkin.id));
    dispatch(Actions.loadEventAttaches(checkin.id));
  };
  return (
    <div>
      <Header
        title={"Vendor/Visitor Check-in"}
        desc={
          "Streamline the process of vendor and visitor check-ins, enhancing security and maintaining an organized record of community visits"
        }
        rightComponent={() => (
          <ButtonSmallOutlinePadSmall
            name="Add vendor checkin +"
            action={() => {
              setIsOpen(true);
            }}
          />
        )}
      ></Header>
      <AddVendorCheckin isOpen={isOpen} setIsOpen={setIsOpen} />
      <AddGuest isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <WorkOrderDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={vendorCheckins}
              itemsPerPage={5}
              headers={headers}
              title={"Transactions"}
              show={false}
              action={(item: any) => {
                return (
                  <div className="flex text-sm gap-5">
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        setWorkOrder(item);
                        setIsOpen4(true);
                      }}
                    >
                      <img src={eye} />
                      <span>View </span>
                    </div>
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
                    </div>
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
export default Vendor;
