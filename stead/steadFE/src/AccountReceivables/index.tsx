import { Dispatch, useState } from "react";
import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import AddOfflineOrder from "./AddOfflineOrder";
import AddWorkAttach from "./AddWorkAttach";
import AccountReceivableDetails from "./AccountReceivableDetails";
import eye from "../assets/eye.svg";
import * as Actions from "../store/actions";
import ButtonSmallOutlinePadSmall from "../components/Buttons/ButtonSmallOutlinePadSmall";
import AddBill from "./AddBill";
import Filter from "../components/TableWithPagination/Filter";

const AccountReceivables = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const bills = useSelector((state: any) => state.bill.bills);
  const loading = useSelector((state: any) => state.bill.loading);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "group.ref", value: "ID" },
    { key: "group.resource.name", value: "Home Owners" },
    { key: "amount", value: "Amount" },
    { key: "group.created", value: "Issue date" },
    { key: "group.status", value: "Status" },
  ];

  return (
    <div>
      <Header
        title={"Account Receivables"}
        desc={"Keep track of outstanding dues and fees of homeowners."}
        rightComponent={() => (
          <div className="flex flex-col gap-3">
            <ButtonSmallOutlinePadSmall
              name="Offline Wallet Deposit +"
              action={() => {
                setIsOpen(true);
              }}
            />
            <ButtonSmallOutlinePadSmall
              name="Create Bill +"
              action={() => {
                setIsOpen2(true);
              }}
            />
          </div>
        )}
      ></Header>
      <AddOfflineOrder isOpen={isOpen} setIsOpen={setIsOpen} />
      <AddBill isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <AccountReceivableDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <Filter filter="account" />
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={bills ? bills.results : []}
              itemsPerPage={20}
              headers={headers}
              title={"Transactions"}
              loading={loading}
              show={false}
              prev={bills && bills.previous}
              next={bills && bills.next}
              nextAction={() => {
                dispatch(Actions.loadBills("", "", "", bills && bills.next));
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadBills("", "", "", bills && bills.previous)
                );
              }}
              action={(item: any) => {
                return (
                  <div className="flex text-sm gap-5">
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        dispatch(Actions.selectBill(item));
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
export default AccountReceivables;
