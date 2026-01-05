import { Dispatch, useEffect, useState } from "react";
import Container from "../../components/Container";
import TableWithPagination from "../../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import eye from "../assets/eye.svg";
import ReportViolation from "./ReportViolation";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./ViewDetails";
import Filter from "../../components/TableWithPagination/Filter";

const Violations = () => {
  const violate: String | null = localStorage.getItem("violate");

  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.violation.loading);
  const violations = useSelector((state: any) => state.violation.violations);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  useEffect(() => {
    if (violate) {
      setIsOpen(true);
    }
  }, [violate]);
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
        title={"Violations Overview/Violation Report"}
        desc={
          "Get an overview of all your violations, viewviolation details, and report any violations you notice."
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
      <ReportViolation
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        violate={violate}
      />
      <AddComment isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <WorkOrderDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <Filter filter="violations" />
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
                  Actions.loadViolation("", "", violations && violations.next)
                );
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadViolation(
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
export default Violations;
