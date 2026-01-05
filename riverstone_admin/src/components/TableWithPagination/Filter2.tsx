import { IoFilterCircleSharp } from "react-icons/io5";
import { Popover } from "@headlessui/react";
import BasicInputSolid from "../Inputs/BasicInputSolid";
import ButtonSmallSolid from "../Buttons/ButtonSmallSolid";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, useState } from "react";
import * as Actions from "../../store/actions";

const Filter2: React.FC<any> = ({ filter }) => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.app.loading);
  const dateRange = useSelector((state: any) => state.app.dateRange);
  const resource = useSelector((state: any) => state.auth.resource);
  const [date, setDate] = useState({
    start_date: dateRange.currentWeekStart,
    end_date: dateRange.currentWeekEnd,
  });

  return (
    <div className="relative">
      {" "}
      <Popover>
        <Popover.Button>
          {" "}
          <button className="px-6 py-4 flex items-center gap-3 rounded text-base  text-[#4C6E81] border-[#4C6E81] border-[1px] bg-transparent hover:text-[#7EB7D7] hover:border-[#7EB7D7]">
            Filter
            <IoFilterCircleSharp className="text-2xl" />
          </button>
        </Popover.Button>
        <Popover.Panel>
          {({ close }) => (
            <div className="absolute z-[2423433454] left-0">
              <div className="bg-gray-200 p-4">
                {/* Search Bar */}
                {/*     {filter.params.includes("search") && (
                  <div className="mb-4">
                    <BasicInputSolid
                      label="Search"
                      placeholder="Type to search..."
                    />
                  </div>
                )} */}

                {/* Date Range */}

                <div className="flex items-center">
                  <BasicInputSolid
                    type="date"
                    label="Start Date"
                    value={date.start_date}
                    onChange={(e: any) => {
                      setDate({ ...date, start_date: e.target.value });
                    }}
                  />
                  <span className="mx-2">to</span>
                  <BasicInputSolid
                    type="date"
                    label="End Date"
                    value={date.end_date}
                    onChange={(e: any) => {
                      setDate({ ...date, end_date: e.target.value });
                    }}
                  />
                </div>

                <div className="flex gap-3 mt-3 w-full justify-between">
                  <ButtonSmallSolid
                    name={loading ? "Loading" : " Filter Result"}
                    action={() => {
                      console.log("HE");
                      filter === "aging"
                        ? dispatch(
                            Actions.loadAging(
                              date,
                              resource.company,
                              resource.category.id,
                              () => {
                                close();
                                dispatch(Actions.setRangeReport2(date));
                              }
                            )
                          )
                        : dispatch(
                            Actions.loadAgingReport(
                              date,
                              resource.company,
                              resource.category.id,
                              () => {
                                close();
                                dispatch(Actions.setRangeReport(date));
                              }
                            )
                          );
                    }}
                  />{" "}
                  <ButtonSmallSolid
                    name="Reset Result"
                    action={() => {
                      filter === "aging"
                        ? dispatch(
                            Actions.loadAging(
                              {
                                start_date: dateRange.currentMonthStart,
                                end_date: dateRange.today,
                              },
                              resource.company,
                              resource.category.id,
                              () => {
                                close();
                                dispatch(
                                  Actions.setRangeReport2({
                                    start_date: dateRange.currentMonthStart,
                                    end_date: dateRange.today,
                                  })
                                );
                              }
                            )
                          )
                        : dispatch(
                            Actions.loadAgingReport(
                              {
                                start_date: dateRange.currentMonthStart,
                                end_date: dateRange.today,
                              },
                              resource.company,
                              resource.category.id,
                              () => {
                                close();
                                dispatch(
                                  Actions.setRangeReport({
                                    start_date: dateRange.currentMonthStart,
                                    end_date: dateRange.today,
                                  })
                                );
                              }
                            )
                          );
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </Popover.Panel>
      </Popover>
    </div>
  );
};
export default Filter2;
