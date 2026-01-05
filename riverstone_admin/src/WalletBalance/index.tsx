import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";

import Header from "../Overview/Header";

import { useSelector } from "react-redux";

import Filter from "./Filter";

const WalletBalance = () => {
  const wallets = useSelector((state: any) => state.app.wallets);
  const loading = useSelector((state: any) => state.app.loading);

  const headers = [
    { key: "user", value: "Resident" },
    { key: "unit", value: "Unit Number" },
    { key: "amount", value: "Amount" },
    { key: "total", value: "Total Balanace" },
  ];

  return (
    <div>
      <Header
        title={"User Wallets"}
        desc={"Keep track of outstanding dues and fees of homeowners."}
        rightComponent={() => <></>}
      ></Header>
      <div className="mt-28">
        <Container>
          <Filter filter="account" />
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={wallets ? wallets : []}
              itemsPerPage={20}
              headers={headers}
              title={"Transactions"}
              loading={loading}
              show={false}
              /*  prev={wallets && wallets.previous}
              next={wallets && wallets.next}
              nextAction={() => {
                // dispatch(Actions.loadBills("", "", "", bills && bills.next));
              }}
              prevAction={() => {
                /*   dispatch(
                  Actions.loadBills("", "", "", bills && bills.previous)
                ); 
              }} */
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
export default WalletBalance;
