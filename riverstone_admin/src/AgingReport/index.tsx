import { Dispatch, useState } from "react";
import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import AddOfflineOrder from "./AddOfflineOrder";
import AddWorkAttach from "./AddWorkAttach";
import AccountReceivableDetails from "./AccountReceivableDetails";
import * as Actions from "../store/actions";
import ButtonSmallOutlinePadSmall from "../components/Buttons/ButtonSmallOutlinePadSmall";
import AddBill from "./AddBill";
import moment from "moment";
import * as XLSX from "xlsx";
import Filter2 from "../components/TableWithPagination/Filter2";

const AgingReport = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const bills = useSelector((state: any) => state.bill.bills);
  const loading = useSelector((state: any) => state.app.loading);
  const reports = useSelector((state: any) => state.app.reports);
  const reportRange = useSelector((state: any) => state.app.reportRange);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "resource", value: "Resource" },
    { key: "resource_unit_no", value: "Resource Unit Number" },
    { key: "account_no", value: "Account Number" },
    { key: "owners_name", value: "Owner Name" },
    { key: "owners_email", value: "Owners Email" },
    { key: "total_session_bill", value: "total month HOA bill" },
    {
      key: "total_outstanding",
      value:
        "Final Total Combined debt outstanding (miscellaneous bills / violations + HOA not paid)",
    },
    { key: "total_payment", value: "Total payment made with stripe" },
    {
      key: "total_wallet_payment",
      value:
        "Total payments made offline payments/wallet  (checks,zelle,ach debits)",
    },
    { key: "final_debt", value: "Final Debt" },
    { key: "total_balance", value: "total wallet balance" },
    { key: "resource_balance", value: "unit wallet balance" },
    { key: "user_balance", value: "owner wallet balance" },
    {
      key: "total_bill_cumulative_count",
      value: "Number of individual bill generated",
    },
    { key: "total_billable", value: "Total combined Debt" },
    { key: "total_billable_count", value: "Total Debt Count" },
    { key: "total_workorder", value: "Total WorkOrder" },
    { key: "total_workorder_count", value: "Total worlorder count" },
    { key: "total_violation", value: "Total violation" },
    { key: "total_violation_count", value: "total violation count" },
    { key: "total_session_bill_count", value: "total session bill count" },
    {
      key: "total_payment_count",
      value: "Number of individual stripe payment",
    },
    { key: "total_wallet_payment_count", value: "Total wallet payment count" },
  ];

  const exportToExcel = (jsonData: any) => {
    const wb = XLSX.utils.book_new();
    const headers = [
      [
        "Resource",
        "Resource Unit Number",
        "Account Number",
        "Owner Name",
        "Owners Email",
        "Total Month HOA Bill",
        "Total payment made with stripe",
        "Total payments made offline payments/wallet  (checks, zelle, ach debits)",
        "Final Total Combined debt outstanding (miscellaneous bills / violations + HOA not paid)",
        "Total Wallet Balance",
      ],
    ];

    // Specify the columns you want to include
    const columnsToInclude = [
      "resource",
      "resource_unit_no",
      "account_no",
      "owners_name",
      "owners_email",
      "total_session_bill",
      "total_payment",
      "total_wallet_payment",
      "total_outstanding",
      "total_balance",
    ];

    // Filter jsonData to include only specified columns
    const filteredData = jsonData.map((item: any) => {
      const filteredItem: any = {};
      columnsToInclude.forEach((column) => {
        filteredItem[column] = item[column];
      });
      return filteredItem;
    });

    // Create a worksheet with headers
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet([]);
    XLSX.utils.sheet_add_aoa(ws, headers);

    // Add the filtered data to the worksheet, starting from the second row
    XLSX.utils.sheet_add_json(ws, filteredData, {
      origin: "A2",
      skipHeader: true,
    });

    // Calculate the sum of specified columns
    const sumRow = [
      "", // Empty cell for the "Resource" column, adjust if needed
      "", // Empty cell for the "Resource Unit Number" column, adjust if needed
      "", // Empty cell for the "Account Number" column, adjust if needed
      "", // Empty cell for the "Owner Name" column, adjust if needed
      "", // Empty cell for the "Owners Email" column, adjust if needed
      ...columnsToInclude
        .slice(5)
        .map((column) =>
          filteredData.reduce(
            (total: any, item: any) => total + (parseFloat(item[column]) || 0),
            0
          )
        ),
    ];

    // Add the sum row to the worksheet
    XLSX.utils.sheet_add_aoa(ws, [sumRow], { origin: -1 });

    // Add the worksheet to the workbook
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    // Save the workbook as a blob
    XLSX.writeFile(
      wb,
      `Association Report from ${moment(reportRange.start_date).format(
        "ddd, DD MMM YYYY"
      )} to ${moment(reportRange.end_date).format("ddd, DD MMM YYYY")}.xlsx`
    );
  };

  /*  const exportToExcel = (jsonData: any) => {
    const wb = XLSX.utils.book_new();
    const headers = [
      [
        "Resource",
        "Resource Unit Number",
        "Account Number",
        "Owner Name",
        "Owners Email",
        "Total Month HOA Bill",
        "Total payment made with stripe",
        "Total payments made offline payments/wallet  (checks,zelle,ach debits)",
        "Final Total Combined debt outstanding (miscellaneous bills / violations + HOA not paid)",
        "Total Wallet Balance",
      ],
    ];

    // Specify the columns you want to include
    const columnsToInclude = [
      "resource",
      "resource_unit_no",
      "account_no",
      "owners_name",
      "owners_email",
      "total_session_bill",
      "total_payment",
      "total_wallet_payment",
      "total_outstanding",
      "total_balance",
    ];

    // Filter jsonData to include only specified columns
    const filteredData = jsonData.map((item: any) => {
      const filteredItem: any = {};
      columnsToInclude.forEach((column) => {
        filteredItem[column] = item[column];
      });
      return filteredItem;
    });
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet([]);
    XLSX.utils.sheet_add_aoa(ws, headers);

    //Starting in the second row to avoid overriding and skipping headers
    XLSX.utils.sheet_add_json(ws, filteredData, {
      origin: "A2",
      skipHeader: true,
    });

    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    XLSX.writeFile(
      wb,
      `Association Report from  ${moment(reportRange.start_date).format(
        "ddd, DD MMM YYYY"
      )} to ${moment(reportRange.end_date).format("ddd, DD MMM YYYY")}.xlsx`
    );
  }; */
  return (
    <div>
      <Header
        title={
          "Association Report from " +
          `${moment(reportRange.start_date).format(
            "ddd, DD MMM YYYY"
          )} to ${moment(reportRange.end_date).format("ddd, DD MMM YYYY")}`
        }
        desc={"Keep track of outstanding dues and fees of homeowners."}
        rightComponent={() => (
          <div className="flex flex-col gap-3">
            {reports && (
              <ButtonSmallOutlinePadSmall
                name="Export Result"
                action={() => {
                  exportToExcel(reports);
                }}
              />
            )}
          </div>
        )}
      ></Header>
      <AddOfflineOrder isOpen={isOpen} setIsOpen={setIsOpen} />
      <AddBill isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <AccountReceivableDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <Filter2 filter={"summary"} />
          <div className="grid grid-cols-1 gap-7 py-3">
            <TableWithPagination
              data={reports ? reports : []}
              itemsPerPage={reports && reports.length}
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
              action={() => {}}
            />
          </div>
        </Container>
      </div>
    </div>
  );
};
export default AgingReport;
