import * as XLSX from "xlsx";
import ButtonSmallOutlinePadSmall from "../components/Buttons/ButtonSmallOutlinePadSmall";

const ExportExcel = ({ data, fileName }: any) => {
  const exportToExcel = () => {
    // Convert JSON data to worksheet
    const ws = XLSX.utils.json_to_sheet(data);

    // Create a workbook with the worksheet
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    // Save the workbook as a blob
    /* @ts-ignore */
    const blob: any = XLSX.write(wb, { bookType: "xlsx", type: "file" });

    // Create a download link and trigger click
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName || "data.xlsx";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <ButtonSmallOutlinePadSmall
      name="Export to excel"
      action={() => {
        exportToExcel();
      }}
    />
  );
};

export default ExportExcel;
