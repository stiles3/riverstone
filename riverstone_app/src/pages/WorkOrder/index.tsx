import { Dispatch, useState } from "react";
import ButtonSmallOutlinePadSmall from "../../components/Buttons/ButtonSmallOutlinePadSmall";
import Container from "../../components/Container";
import TableWithPagination from "../../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import attachment from "../assets/attachment.svg";
import comment from "../assets/comment.svg";
import eye from "../assets/eye.svg";
import AddWorkOrder from "./AddWorkOrder";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./WorkOrderDetails";
import Filter from "../../components/TableWithPagination/Filter";

const WorkOrder = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const resource = useSelector((state: any) => state.auth.resource);
  const works = useSelector((state: any) => state.work.works);
  const loading = useSelector((state: any) => state.work.loading);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "ref", value: "ID" },
    { key: "due_date", value: "Due Date" },
    { key: "desc", value: "Note" },
    { key: "order_status.title", value: "Status" },
  ];
  const setWorkOrder = (workOrder: any) => {
    dispatch(Actions.selectWorkOrders(workOrder));
    dispatch(Actions.loadWorkAttaches(resource.id, workOrder.id));
    dispatch(Actions.loadWorkComments(resource.id, workOrder.id));
  };
  console.log(works);
  return (
    <div>
      <Header
        title={"Work Order Request/Overview"}
        desc={
          "Easily request maintenance or repairs, track work order progress"
        }
        rightComponent={() => (
          <ButtonSmallOutlinePadSmall
            name="Add new work order  +"
            action={() => {
              setIsOpen(true);
            }}
          />
        )}
      ></Header>
      <AddWorkOrder isOpen={isOpen} setIsOpen={setIsOpen} />
      <AddComment isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <WorkOrderDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <Filter filter="work" />
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={works ? works.results : []}
              itemsPerPage={5}
              headers={headers}
              show={false}
              title={"Transactions"}
              loading={loading}
              prev={works && works.previous}
              next={works && works.next}
              nextAction={() => {
                dispatch(Actions.loadWorkOrders("", "", works && works.next));
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadWorkOrders("", "", works && works.previous)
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
export default WorkOrder;
