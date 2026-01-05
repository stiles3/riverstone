import Container from "../components/Container";

import Header from "../Overview/Header";

import { useSelector } from "react-redux";

import ButtonSmallOutlinePadSmall from "../components/Buttons/ButtonSmallOutlinePadSmall";

import moment from "moment";
import * as XLSX from "xlsx";
import AgingReport from "./AgingReport";
import { sortExportResult } from "../utils/Helpers";
import Filter2 from "../components/TableWithPagination/Filter2";

const Aging = () => {
  const aging = useSelector((state: any) => state.app.aging);
  const reportRange = useSelector((state: any) => state.app.reportRange2);
  const exportToExcel = (jsonData: any) => {
    const wb = XLSX.utils.book_new();
    const headers = [["Resource", "Owner Name", "Total Paid", "Total Debt"]];

    // Specify the columns you want to include

    // Filter jsonData to include only specified columns

    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet([]);
    XLSX.utils.sheet_add_aoa(ws, headers);

    //Starting in the second row to avoid overriding and skipping headers
    XLSX.utils.sheet_add_json(ws, jsonData, {
      origin: "A2",
      skipHeader: true,
    });

    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    XLSX.writeFile(wb, "filename.xlsx");
  };
  return (
    <div>
      <Header
        title={
          "Association report from " +
          `${moment(reportRange.start_date).format(
            "ddd, DD MMM YYYY"
          )} to ${moment(reportRange.end_date).format("ddd, DD MMM YYYY")}`
        }
        desc={"Keep track of outstanding dues and fees of homeowners."}
        rightComponent={() => (
          <div className="flex flex-col gap-3">
            {aging && (
              <ButtonSmallOutlinePadSmall
                name="Export Aging report "
                action={() => {
                  exportToExcel(sortExportResult(aging));
                }}
              />
            )}
          </div>
        )}
      ></Header>

      <div className="mt-28">
        <Container>
          <Filter2 filter={"aging"} />
          <div className="grid grid-cols-1 gap-7">
            <AgingReport />
          </div>
        </Container>
      </div>
    </div>
  );
};
export default Aging;
