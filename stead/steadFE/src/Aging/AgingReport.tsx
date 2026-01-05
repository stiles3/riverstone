import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { sortByUnit } from "../utils/Helpers";
import Empty from "../utils/Empty";

const AgingReport = () => {
  const [sortedAging, setSortedAging] = useState([]);
  const aging = useSelector((state: any) => state.app.aging);

  useEffect(() => {
    console.log(aging);
    if (aging) {
      setSortedAging(sortByUnit(Object.keys(aging)));
    }
  }, [aging]);
  console.log(aging, sortedAging);
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Aging Report</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {aging && Object.keys(aging).length > 0 ? (
          sortedAging.map((unit: any) => (
            <div key={unit} className="border p-4 rounded-md shadow-md">
              <h3 className="text-xl font-semibold mb-2">{unit}</h3>
              <div className="flex flex-col">
                <div className="mb-2">
                  <span className="font-semibold">Total Paid:</span> $
                  {aging[unit].total_paid.toFixed(2)}
                </div>
                <div className="mb-2">
                  <span className="font-semibold">Total Debt:</span> $
                  {aging[unit].total_debt.toFixed(2)}
                </div>
                <div className="mb-2">
                  <span className="font-semibold">Owners:</span>{" "}
                  {aging[unit].owners.join(", ")}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="w-full flex items-">
            {" "}
            <Empty />
          </div>
        )}
      </div>
    </div>
  );
};

export default AgingReport;
