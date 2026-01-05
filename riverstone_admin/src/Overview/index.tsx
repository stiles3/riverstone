import { useDispatch, useSelector } from "react-redux";
import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";
import BannerCards from "./BannerCards";
import Header from "./MainHeader";
import eye from "../assets/eye.svg";
import WorkOrderDetails from "../WorkOrder/WorkOrderDetails";
import { Dispatch, useState } from "react";
import * as Actions from "../store/actions";

const Overview = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const resource = useSelector((state: any) => state.auth.resource);
  const [isOpen, setIsOpen] = useState(false);
  const works = useSelector((state: any) => state.work.boardWorks);
  const invoices = useSelector((state: any) => state.invoice.invoices);

  const setWorkOrder = (workOrder: any) => {
    dispatch(Actions.selectWorkOrders(workOrder));
    dispatch(Actions.loadWorkAttaches(resource.id, workOrder.id));
    dispatch(Actions.loadWorkComments(resource.id, workOrder.id));
  };
  /*  const data2 = [
    {
      date: "Row 1 Column 1",
      description: "Row 1 Column 2",
      amount: "0.0",
      status: "Row 1 Column 1",
    },
    {
      date: "Row 1 Column 1",
      description: "Row 1 Column 2",
      amount: "0.0",
      status: "Row 1 Column 1",
    },
    {
      date: "Row 1 Column 1",
      description: "Row 1 Column 2",
      amount: "0.0",
      status: "Row 1 Column 1",
    },
  ]; */
  const headers = [
    { key: "due_date", value: "issueDate" },
    { key: "desc", value: "Note" },
    { key: "order_status.title", value: "Status" },
  ];
  const header2 = [
    { key: "ref", value: "Invoice Id" },
    { key: "resource.name", value: "House" },
    { key: "comment", value: "Description" },
    { key: "created", value: "Issue Date" },
    { key: "total_amount", value: "Amount" },
    { key: "status", value: "Status" },
  ];
  return (
    <div>
      <Header
        title={"Dashboard"}
        desc={
          "Get an at-a-glance view of your community information, upcoming events, recent updates, and important notifications all in one place."
        }
        rightComponent={() => <></>}
      >
        <BannerCards />
      </Header>

      <div className="mt-28">
        <WorkOrderDetails isOpen={isOpen} setIsOpen={setIsOpen} />
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            <TableWithPagination
              data={works ? works.results.slice(0, 5) : []}
              itemsPerPage={20}
              headers={headers}
              path={"/review/work_order"}
              title={"Work order"}
              action={(item: any) => {
                return (
                  <div className="flex text-sm gap-5">
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        setWorkOrder(item);
                        setIsOpen(true);
                      }}
                    >
                      <img src={eye} />
                      <span>View </span>
                    </div>
                  </div>
                );
              }}
            />{" "}
            <TableWithPagination
              data={invoices ? invoices.slice(0, 5) : []}
              itemsPerPage={20}
              headers={header2}
              path={"/invoice"}
              title={"Invoices"}
              action={() => {}}
            />
          </div>
        </Container>
      </div>
    </div>
  );
};
export default Overview;
