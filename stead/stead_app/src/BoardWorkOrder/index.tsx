import { Dispatch, useState } from "react";
import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import eye from "../assets/eye.svg";
import AddWorkOrder from "./AddWorkOrder";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./WorkOrderDetails";
import Filter from "../components/TableWithPagination/Filter";

const BoardWorkOrder = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const resource = useSelector((state: any) => state.auth.resource);
  const loading = useSelector((state: any) => state.work.loading);
  const boardWorks = useSelector((state: any) => state.work.boardWorks);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "id", value: "ID" },
    { key: "created", value: "Issue Date" },
    { key: "due_date", value: "issueDate" },
    { key: "desc", value: "Note" },
    { key: "order_status.title", value: "Status" },
  ];
  const setWorkOrder = (workOrder: any) => {
    dispatch(Actions.selectWorkOrders(workOrder));
    dispatch(Actions.loadWorkAttaches(resource.id, workOrder.id));
    dispatch(Actions.loadWorkComments(resource.id, workOrder.id));
  };
  return (
    <div>
      <Header
        title={"Work Order Review"}
        desc={
          "Review and manage maintenance and repair requests of homeowners, track the status of work orders, and ensure concerns are addressed promptly."
        }
        rightComponent={() => (
          <></>
          /*  <ButtonSmallOutlinePadSmall
            name="Add new work order  +"
            action={() => {
              setIsOpen(true);
            }}
          /> */
        )}
      ></Header>
      <AddWorkOrder isOpen={isOpen} setIsOpen={setIsOpen} />
      <AddComment isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <WorkOrderDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <Filter filter="work-board" />
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={boardWorks ? boardWorks.results : []}
              itemsPerPage={5}
              headers={headers}
              title={"Transactions"}
              loading={loading}
              prev={boardWorks && boardWorks.previous}
              next={boardWorks && boardWorks.next}
              nextAction={() => {
                dispatch(
                  Actions.loadBoardWorkOrders(
                    "",
                    "",
                    boardWorks && boardWorks.next
                  )
                );
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadBoardWorkOrders(
                    "",
                    "",
                    boardWorks && boardWorks.previous
                  )
                );
              }}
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
                    {/*
                   <div
                     className="flex gap-3  items-center cursor-pointer"
                     onClick={() => {
                       setWorkOrder(item);
                       setIsOpen2(true);
                     }}
                   >
                     <img src={comment} />
                     <span>Add Comment </span>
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
                   */}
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
export default BoardWorkOrder;
