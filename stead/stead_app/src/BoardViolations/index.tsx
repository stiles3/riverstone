import { Dispatch, useState } from "react";
import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import eye from "../assets/eye.svg";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./ViewDetails";
import Filter from "../components/TableWithPagination/Filter";

const BoardViolations = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const violations = useSelector(
    (state: any) => state.violation.boardViolations
  );
  const loading = useSelector((state: any) => state.violation.loading);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "ref", value: "ID" },
    { key: "created", value: "Issue Date" },
    { key: "content", value: "Violation Details" },
    { key: "fine_amount", value: "Amount" },
    { key: "status", value: "Status" },
  ];
  const setViolation = (violation: any) => {
    dispatch(Actions.selectViolation(violation));
    dispatch(Actions.loadViolationAttaches(violation.id));
    // dispatch(Actions.loadWorkComments(resource.id, workOrder.id));
  };
  return (
    <div>
      <Header
        title={"Violation Reviews"}
        desc={
          "Review any community rule violations, see associated details, andtrack the progress of resolution efforts for each home owner"
        }
        rightComponent={() => <></>}
      ></Header>

      <AddComment isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <WorkOrderDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <Filter filter="violations-board" />
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={violations ? violations.results : []}
              itemsPerPage={10}
              headers={headers}
              show={false}
              title={"Transactions"}
              loading={loading}
              prev={violations && violations.previous}
              next={violations && violations.next}
              nextAction={() => {
                dispatch(
                  Actions.loadBoardViolation(
                    "",
                    "",
                    "",
                    violations && violations.next
                  )
                );
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadBoardViolation(
                    "",
                    "",
                    "",
                    violations && violations.previous
                  )
                );
              }}
              action={(item: any) => {
                return (
                  <div className="flex text-sm gap-5">
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        setViolation(item);
                        setIsOpen4(true);
                      }}
                    >
                      <img src={eye} />
                      <span>View </span>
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
export default BoardViolations;
