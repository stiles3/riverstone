import { Dispatch, useState } from "react";
import Container from "../../components/Container";
import TableWithPagination from "../../components/TableWithPagination";
import eye from "../assets/eye.svg";
import Header from "../Overview/Header";
import * as Actions from "../../store/actions";
import { useDispatch, useSelector } from "react-redux";
import AddWorkOrder from "./AddAccRequest";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./InvoiceDetails";
import Filter from "../../components/TableWithPagination/Filter";

const Invoice = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const invoices = useSelector((state: any) => state.invoice.invoices);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "ref", value: "Invoice Id" },
    { key: "resource.name", value: "House" },
    { key: "comment", value: "Description" },
    { key: "created", value: "Issue Date" },
    { key: "total_amount", value: "Amount" },
    { key: "status", value: "Status" },
  ];

  const setInvoice = (invoice: any) => {
    dispatch(Actions.selectInvoice(invoice));
  };

  return (
    <div>
      <Header
        title={"Invoice Approval"}
        desc={
          "Approve pending invoices, view detailed breakdowns of charges, and contribute to the financial stability of the community."
        }
        rightComponent={() => (
          <></>
          /*  <ButtonSmallOutlinePadSmall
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
      <WorkOrderDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <Filter filter="invoice" />
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={invoices}
              itemsPerPage={5}
              headers={headers}
              show={false}
              title={"Transactions"}
              action={(item: any) => {
                return (
                  <div className="flex text-sm gap-5">
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        setInvoice(item);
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
export default Invoice;
