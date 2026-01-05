import { useState, Dispatch } from "react";
import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import AddWorkOrder from "./AddAccRequest";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddAccAttach";
import AccDetails from "./AccDetails";
import * as Actions from "../store/actions";
import eye from "../assets/eye.svg";
import Filter from "../components/TableWithPagination/Filter";

const BoardAccRequest = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const resource = useSelector((state: any) => state.auth.resource);
  const boardAccs = useSelector((state: any) => state.work.boardAccs);
  const loading = useSelector((state: any) => state.work.loading);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "id", value: "ID" },
    { key: "desc", value: "Description" },
    { key: "created", value: "Issue Date" },
    { key: "due_date", value: "Due Date" },
    { key: "amount", value: "Amount" },
    { key: "order_status.title", value: "Status" },
  ];
  const setWorkOrder = (workOrder: any) => {
    dispatch(Actions.selectAcc(workOrder));
    dispatch(Actions.loadWorkAttaches(resource.id, workOrder.id));
    dispatch(Actions.loadWorkComments(resource.id, workOrder.id));
  };

  return (
    <div>
      <Header
        title={"Acc Review"}
        desc={
          "Check the status of architectural change requested by homeowners, review feedback, and monitor the approval process for modifications to your property."
        }
        rightComponent={() => (
          <></>
          /*   <ButtonSmallOutlinePadSmall
            name="Make a request +"
            action={() => {
              setIsOpen(true);
            }}
          /> */
        )}
      ></Header>
      <AddWorkOrder isOpen={isOpen} setIsOpen={setIsOpen} />
      <AddComment isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <AccDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <Filter filter="acc-board" />
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={boardAccs ? boardAccs.results : []}
              itemsPerPage={5}
              headers={headers}
              title={"Transactions"}
              loading={loading}
              prev={boardAccs && boardAccs.previous}
              next={boardAccs && boardAccs.next}
              nextAction={() => {
                dispatch(
                  Actions.loadBoardAccOrders(
                    "",
                    "",
                    boardAccs && boardAccs.next
                  )
                );
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadBoardAccOrders(
                    "",
                    "",
                    boardAccs && boardAccs.previous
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
                    {/*  <div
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
export default BoardAccRequest;
