import { useState, Dispatch, useEffect } from "react";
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
import EditAccRequest from "./EditAccRequest";
import attachment from "../assets/attachment.svg";
import comment from "../assets/comment.svg";
import { AiOutlineEdit } from "react-icons/ai";
import { sortWorkOrder } from "../utils/Helpers";
import AccInvoice from "./AccInvoice";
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
  const [isOpen5, setIsOpen5] = useState(false);
  const [isOpen6, setIsOpen6] = useState(false);
  const [currLog, setCurrLog] = useState("pending");
  const [data, setData] = useState<any>(null);

  const headers = [
    { key: "ref", value: "ID" },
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
  useEffect(() => {
    if (boardAccs) {
      let resData = boardAccs.results;
      setData(sortWorkOrder(resData));
    }
  }, [boardAccs]);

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
      <AccDetails
        isOpen={isOpen4}
        setIsOpen={setIsOpen4}
        setIsOpen2={setIsOpen6}
      />
      <EditAccRequest isOpen={isOpen5} setIsOpen={setIsOpen5} />
      <AccInvoice isOpen={isOpen6} setIsOpen={setIsOpen6} />

      <div className="mt-28">
        <Container>
          <Filter filter="acc" />
          <div className="text-sm mb-5 font-medium text-center text-gray-500 border-b border-gray-200 dark:text-gray-400 dark:border-gray-700">
            <ul className="flex flex-wrap -mb-px">
              <li className="mr-2">
                <a
                  href="#"
                  className={
                    currLog === "all"
                      ? "inline-block p-4 text-blue-600 border-b-2 border-blue-600 rounded-t-lg active dark:text-blue-500 dark:border-blue-500"
                      : "inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                  }
                  aria-current="page"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrLog("all");
                  }}
                >
                  All
                </a>
              </li>
              <li className="mr-2">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrLog("pending");
                  }}
                  className={
                    currLog === "pending"
                      ? "inline-block p-4 text-blue-600 border-b-2 border-blue-600 rounded-t-lg active dark:text-blue-500 dark:border-blue-500"
                      : "inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                  }
                >
                  Pending
                </a>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={
                currLog === "all"
                  ? data
                    ? data.all
                    : []
                  : data
                  ? data.pending
                  : []
              }
              itemsPerPage={20}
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
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        setWorkOrder(item);
                        setIsOpen5(true);
                      }}
                    >
                      <AiOutlineEdit className="text-2xl" />
                      <span>Edit </span>
                    </div>
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        setWorkOrder(item);
                        setIsOpen2(true);
                      }}
                    >
                      <img src={comment} />
                      <span> Notes </span>
                    </div>
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        setWorkOrder(item);
                        setIsOpen3(true);
                      }}
                    >
                      <img src={attachment} />
                      <span> Attachment </span>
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
export default BoardAccRequest;
