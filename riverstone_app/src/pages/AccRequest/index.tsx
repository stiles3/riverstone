import { useState, Dispatch } from "react";
import ButtonSmallOutlinePadSmall from "../../components/Buttons/ButtonSmallOutlinePadSmall";
import Container from "../../components/Container";
import TableWithPagination from "../../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import AddWorkOrder from "./AddAccRequest";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddAccAttach";
import AccDetails from "./AccDetails";
import * as Actions from "../../store/actions";
import attachment from "../assets/attachment.svg";
import comment from "../assets/comment.svg";
import eye from "../assets/eye.svg";

const AccRequest = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.work.loading);
  const resource = useSelector((state: any) => state.auth.resource);
  const accs = useSelector((state: any) => state.work.accs);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "ref", value: "ID" },
    { key: "desc", value: "Description" },
    { key: "due_date", value: "Due Date" },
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
        title={"Acc Request"}
        desc={
          "Submit and track your architectural change requests, providing necessary details and documents for your proposed modifications."
        }
        rightComponent={() => (
          <ButtonSmallOutlinePadSmall
            name="Make a request +"
            action={() => {
              setIsOpen(true);
            }}
          />
        )}
      ></Header>
      <AddWorkOrder isOpen={isOpen} setIsOpen={setIsOpen} />
      <AddComment isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <AccDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={accs ? accs.results : []}
              itemsPerPage={5}
              headers={headers}
              show={false}
              title={"Transactions"}
              loading={loading}
              prev={accs && accs.previous}
              next={accs && accs.next}
              nextAction={() => {
                dispatch(Actions.loadAccOrders("", "", accs && accs.next));
              }}
              prevAction={() => {
                dispatch(Actions.loadAccOrders("", "", accs && accs.previous));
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
export default AccRequest;
