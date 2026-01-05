import { Dispatch, useState } from "react";
import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import AddWorkOrder from "./AddWorkOrder";
import CreateBroadcast from "./CreateBroadcast";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./WorkOrderDetails";
import * as Actions from "../store/actions";
import ButtonSmallOutlinePadSmall from "../components/Buttons/ButtonSmallOutlinePadSmall";

const Notification = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const broadcasts = useSelector((state: any) => state.notification.broadcasts);
  const loading = useSelector((state: any) => state.notification.loading);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "title", value: "Title" },
    { key: "content", value: "Description" },
  ];

  return (
    <div>
      <Header
        title={"Notification Broadcast"}
        desc={""}
        rightComponent={() => (
          <ButtonSmallOutlinePadSmall
            name="Create Broadcast +"
            action={() => {
              setIsOpen2(true);
            }}
          />
        )}
      ></Header>
      <AddWorkOrder isOpen={isOpen} setIsOpen={setIsOpen} />
      <CreateBroadcast isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <WorkOrderDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <div className="grid grid-cols-1 gap-7 relative">
            <TableWithPagination
              show={false}
              data={broadcasts ? broadcasts.results : []}
              itemsPerPage={20}
              headers={headers}
              title={"Transactions"}
              loading={loading}
              prev={broadcasts && broadcasts.previous}
              next={broadcasts && broadcasts.next}
              nextAction={() => {
                dispatch(
                  Actions.loadBroadCast("", broadcasts && broadcasts.next)
                );
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadBroadCast("", broadcasts && broadcasts.previous)
                );
              }}
              action={() => {
                return (
                  /*  <PopupMenu
                    item={item}
                    setProps={setProps}
                    setIsOpen5={setIsOpen5}
                  /> */ <></>
                );
              }}
            />
          </div>
        </Container>
      </div>
    </div>
  );
};
export default Notification;
