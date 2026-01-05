import { Dispatch, useState } from "react";
import ButtonSmallOutlinePadSmall from "../../components/Buttons/ButtonSmallOutlinePadSmall";
import Container from "../../components/Container";
import TableWithPagination from "../../components/TableWithPagination";

import Header from "../Overview/Header";

import AddWorkOrder from "./AddWorkOrder";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./HistoryDetails";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import eye from "../assets/eye.svg";
import * as XLSX from "xlsx";
import Filter from "../../components/TableWithPagination/Filter";

const TransactionHistory = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const [loading, setLoading] = useState(false);
  const history = useSelector((state: any) => state.bill.history);
  const loading2 = useSelector((state: any) => state.bill.loading);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "group.ref", value: "ID" },
    { key: "amount", value: "Amount" },
    { key: "group.created", value: "Issue date" },
    { key: "group.status", value: "Status" },
  ];
  const exportToExcel = (jsonData: any) => {
    setLoading(true);
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(jsonData);
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    XLSX.writeFile(wb, `${"riverstone_report"}.xlsx`);
    setLoading(false);
  };

  return (
    <div>
      <Header
        title={"Transaction History"}
        desc={
          "Access a chronological record of your financial interactions withthe HOA, including payments, charges, and credits."
        }
        rightComponent={() => (
          <ButtonSmallOutlinePadSmall
            name={loading ? "Loading..." : "Export to Excel"}
            action={() => {
              exportToExcel(history);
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
          <Filter filter="transaction" />
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={history}
              itemsPerPage={5}
              show={false}
              loading={loading2}
              headers={headers}
              title={"Transactions"}
              action={(item: any) => {
                return (
                  <div className="flex text-sm gap-5">
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        dispatch(Actions.selectHistory(item));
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
export default TransactionHistory;
