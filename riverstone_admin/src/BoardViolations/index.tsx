import { Dispatch, useState, useEffect } from "react";
import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import eye from "../assets/eye.svg";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./ViewDetails";
import { AiOutlineEdit } from "react-icons/ai";
import ReportViolation from "./ReportViolation";
import ButtonSmallOutlinePadSmall from "../components/Buttons/ButtonSmallOutlinePadSmall";
import Filter from "../components/TableWithPagination/Filter";

const BoardViolations = () => {
  const violate: String | null = localStorage.getItem("violate");
  const dispatch: Dispatch<any> = useDispatch();
  const violations = useSelector((state: any) => state.violation.violations);
  const loading = useSelector((state: any) => state.violation.loading);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);
  const [currLog, setCurrLog] = useState("pending");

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
        title={"Violation Reviews"}
        desc={
          "Review any community rule violations, see associated details, andtrack the progress of resolution efforts for each home owner"
        }
        rightComponent={() => (
          <ButtonSmallOutlinePadSmall
            name="Report a violation +"
            action={() => {
              setIsOpen(true);
            }}
          />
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
          <Filter filter={"violations"} />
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
              data={violations ? violations.results : []}
              itemsPerPage={20}
              headers={headers}
              show={false}
              title={"Transactions"}
              loading={loading}
              prev={violations && violations.previous}
              next={violations && violations.next}
              nextAction={() => {
                dispatch(
                  Actions.loadViolation(
                    "",
                    "",
                    "",
                    violations && violations.next
                  )
                );
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadBills(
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
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        setViolation(item);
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
export default BoardViolations;
