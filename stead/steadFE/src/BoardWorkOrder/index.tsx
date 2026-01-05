import { Dispatch, useEffect, useState } from "react";
import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import eye from "../assets/eye.svg";
import AddWorkOrder from "./AddWorkOrder";
import AddComment from "./AddComment";
import attachment from "../assets/attachment.svg";
import comment from "../assets/comment.svg";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./WorkOrderDetails";
import { AiOutlineEdit } from "react-icons/ai";
import EditWorkOrder from "./EditWorkOrder";
import { sortWorkOrder } from "../utils/Helpers";
import WorkOrderInvoice from "./WorkOrderInvoice";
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
  const [isOpen5, setIsOpen5] = useState(false);
  const [isOpen6, setIsOpen6] = useState(false);
  const [currLog, setCurrLog] = useState("pending");
  const [data, setData] = useState<any>(null);

  const headers = [
    { key: "ref", value: "ID" },
    { key: "created", value: "Issue Date" },
    { key: "due_date", value: "Due date" },
    { key: "desc", value: "Note" },
    { key: "order_status.title", value: "Status" },
  ];
  const setWorkOrder = (workOrder: any) => {
    dispatch(Actions.selectWorkOrders(workOrder));
    dispatch(Actions.loadWorkAttaches(resource.id, workOrder.id));
    dispatch(Actions.loadWorkComments(resource.id, workOrder.id));
  };
  useEffect(() => {
    if (boardWorks) {
      let resData = boardWorks.results;
      setData(sortWorkOrder(resData));
    }
  }, [boardWorks]);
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
      <WorkOrderDetails
        isOpen={isOpen4}
        setIsOpen={setIsOpen4}
        setIsOpen2={setIsOpen6}
      />
      <EditWorkOrder isOpen={isOpen5} setIsOpen={setIsOpen5} />
      <WorkOrderInvoice isOpen={isOpen6} setIsOpen={setIsOpen6} />

      <div className="mt-28">
        <Container>
          <Filter filter={"work"} />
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
              show={false}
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
                      <span>Notes </span>
                    </div>
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        setWorkOrder(item);
                        setIsOpen3(true);
                      }}
                    >
                      <img src={attachment} />
                      <span>Attachment </span>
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
export default BoardWorkOrder;
