import { Dispatch, useState } from "react";
import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";

import Header from "../Overview/Header";

import AddWorkOrder from "./AddWorkOrder";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./HistoryDetails";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import { sortPaymentTrans } from "../utils/Helpers";
import Filter from "../components/TableWithPagination/Filter";

const PaymentTrans = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const paymentTrans = useSelector((state: any) => state.payment.paymentTrans);
  const loading = useSelector((state: any) => state.payment.loading);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "ref", value: "ID" },
    { key: "resident", value: "Resident" },
    { key: "narration", value: "Narration" },
    { key: "amount", value: "Amount" },
    { key: "total_amount", value: "Total Amount" },
    { key: "vendor", value: "Vendor" },
    { key: "created", value: "Issue date" },
    { key: "status", value: "Status" },
  ];

  return (
    <div>
      <Header
        title={"Payment History"}
        desc={
          "Access a chronological record of your financial interactions withthe HOA, including payments, charges, and credits."
        }
        rightComponent={() => <></>}
      ></Header>
      <AddWorkOrder isOpen={isOpen} setIsOpen={setIsOpen} />
      <AddComment isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <WorkOrderDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <Filter filter="payment_trans" />
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={paymentTrans ? sortPaymentTrans(paymentTrans.results) : []}
              itemsPerPage={20}
              show={false}
              headers={headers}
              title={"Transactions"}
              loading={loading}
              prev={paymentTrans && paymentTrans.previous}
              next={paymentTrans && paymentTrans.next}
              nextAction={() => {
                dispatch(
                  Actions.loadPaymentTrans(
                    "",
                    () => {},
                    () => {},
                    paymentTrans && paymentTrans.next
                  )
                );
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadPaymentTrans(
                    "",
                    () => {},
                    () => {},
                    paymentTrans && paymentTrans.next
                  )
                );
              }}
              action={() => {
                return <div className="flex text-sm gap-5"></div>;
              }}
            />
          </div>
        </Container>
      </div>
    </div>
  );
};
export default PaymentTrans;
