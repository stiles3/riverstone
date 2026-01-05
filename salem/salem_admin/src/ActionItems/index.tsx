import { Dispatch, useState } from "react";
import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import AddWorkOrder from "./AddActionItems";
import EditActionItems from "./EditActionItems";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./WorkOrderDetails";
import ButtonSmallOutlinePadSmall from "../components/Buttons/ButtonSmallOutlinePadSmall";
import { AiOutlineEdit } from "react-icons/ai";
import * as Actions from "../store/actions";
import Filter from "../components/TableWithPagination/Filter";
const ActionItems = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.action.loading);
  const actionItems = useSelector((state: any) => state.action.actionItems);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "content", value: "Items" },
    { key: "item_category.title", value: "Category" },
    { key: "created", value: "Issue Date" },
    { key: "due_date", value: "Due Date" },
    { key: "status", value: "Status" },
  ];

  return (
    <div>
      <Header
        title={"Action Items"}
        desc={
          "Stay on top of assigned tasks, action requests, and community initiativesthat require your attention or "
        }
        rightComponent={() => (
          <ButtonSmallOutlinePadSmall
            name="Add action item +"
            action={() => {
              setIsOpen(true);
            }}
          />
        )}
      ></Header>
      <AddWorkOrder isOpen={isOpen} setIsOpen={setIsOpen} />
      <EditActionItems isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <WorkOrderDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <Filter filter="action" />
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={actionItems ? actionItems.results : []}
              itemsPerPage={20}
              headers={headers}
              title={"Transactions"}
              loading={loading}
              show={false}
              prev={actionItems && actionItems.previous}
              next={actionItems && actionItems.next}
              nextAction={() => {
                dispatch(
                  Actions.loadActionItems(
                    "",
                    "",
                    actionItems && actionItems.next
                  )
                );
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadActionItems(
                    "",
                    "",
                    actionItems && actionItems.previous
                  )
                );
              }}
              action={(item: any) => {
                return (
                  <div className="flex text-sm gap-5">
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        dispatch(Actions.selectAction(item));
                        setIsOpen2(true);
                      }}
                    >
                      <AiOutlineEdit className="text-2xl" />
                      <span>Edit </span>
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
export default ActionItems;
