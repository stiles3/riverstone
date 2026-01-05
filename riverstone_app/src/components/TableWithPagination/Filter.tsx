import { IoFilterCircleSharp } from "react-icons/io5";
import { Popover } from "@headlessui/react";
import BasicInputSolid from "../Inputs/BasicInputSolid";
import ButtonSmallSolid from "../Buttons/ButtonSmallSolid";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, useState } from "react";
import * as Actions from "../../store/actions";
import BasicSelectInputSolid from "../Inputs/BasicSelectInputSolid";
import { Button } from "../Buttons";

const Filter: React.FC<any> = ({ filter }) => {
  const dispatch: Dispatch<any> = useDispatch();
  const resource = useSelector((state: any) => state.auth.resource);
  const controller = useSelector((state: any) => state.auth.controller);
  const dateRange = useSelector((state: any) => state.app.dateRange);
  const [date, setDate] = useState({
    startDate: dateRange.currentWeekStart,
    endDate: dateRange.currentWeekEnd,
  });
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  return (
    <div className="relative w-full flex justify-between">
      {" "}
      {filter !== "vendor" && (
        <Popover>
          <Popover.Button>
            {" "}
            <button className="px-6 py-4 flex items-center gap-3 rounded text-base  text-[#4C6E81] border-[#4C6E81] border-[1px] bg-transparent hover:text-secondary hover:border-primary">
              Filter
              <IoFilterCircleSharp className="text-2xl" />
            </button>
          </Popover.Button>
          <Popover.Panel>
            {({}) => (
              <div className="absolute z-[2423433454] left-0">
                <div className="bg-gray-200 p-4">
                  {/* Search Bar */}

                  {/* Date Range */}
                  <div>
                    <div className="flex items-center">
                      <BasicInputSolid
                        type="date"
                        label="Start Date"
                        value={date.startDate}
                        onChange={(e: any) => {
                          setDate({ ...date, startDate: e.target.value });
                        }}
                      />
                      <span className="mx-2">to</span>
                      <BasicInputSolid
                        type="date"
                        label="End Date"
                        value={date.endDate}
                        onChange={(e: any) => {
                          setDate({ ...date, endDate: e.target.value });
                        }}
                      />
                    </div>
                  </div>
                  {filter === "account" && (
                    <BasicSelectInputSolid
                      value={status}
                      label={"Status"}
                      onChange={(e: any) => {
                        if (e.target.value === "Select one") {
                          setStatus("");
                        } else {
                          setStatus(e.target.value);
                        }
                      }}
                    >
                      <option>PAID</option>
                      <option>FAILED</option>
                      <option>CANCEL</option>
                      <option>REJECTED</option>
                      <option>PENDING</option>
                      <option>PROCESSING</option>
                      <option>INTIATED</option>
                    </BasicSelectInputSolid>
                  )}

                  <div className="flex gap-3 mt-3 w-full justify-between">
                    <Button
                      loading={false}
                      onClick={() => {
                        console.log("here", filter);
                        if (filter === "violations") {
                          dispatch(
                            Actions.loadViolation(
                              resource.id,
                              `&start_date=${date.startDate}&end_date=${date.endDate}`
                            )
                          );
                        } else if (filter === "violations-board") {
                          dispatch(
                            Actions.loadBoardViolation(
                              resource.id,
                              controller.id,
                              `&start_date=${date.startDate}&end_date=${date.endDate}`
                            )
                          );
                        } else if (filter === "acc") {
                          dispatch(
                            Actions.loadAccOrders(
                              resource.company,
                              `?order_type_id=1c133804-3264-43b2-a2c3-02a05c87c205&start_date=${date.startDate}&end_date=${date.endDate}`
                            )
                          );
                        } else if (filter === "acc-board") {
                          dispatch(
                            Actions.loadBoardAccOrders(
                              resource.company,
                              `?order_type_id=1c133804-3264-43b2-a2c3-02a05c87c205&start_date=${date.startDate}&end_date=${date.endDate}`
                            )
                          );
                        } else if (filter === "invoice") {
                          dispatch(
                            Actions.loadInvoices(
                              resource.id,
                              `?controller_id=${controller.id}&start_date=${date.startDate}&end_date=${date.endDate}`
                            )
                          );
                        } else if (filter === "action") {
                          dispatch(
                            Actions.loadActionItems(
                              controller.id,
                              `?start_date=${date.startDate}&end_date=${date.endDate}`
                            )
                          );
                        } else if (filter === "work") {
                          dispatch(
                            Actions.loadWorkOrders(
                              resource.company,
                              `?order_type_id=fb364b27-e471-4426-a6b2-f557a50e425e&start_date=${date.startDate}&end_date=${date.endDate}&rbgs=${status}`
                            )
                          );
                        } else if (filter === "work-board") {
                          dispatch(
                            Actions.loadBoardWorkOrders(
                              resource.company,
                              `?order_type_id=fb364b27-e471-4426-a6b2-f557a50e425e&start_date=${date.startDate}&end_date=${date.endDate}&rbgs=${status}`
                            )
                          );
                        } else if (filter === "directory") {
                          dispatch(
                            Actions.loadDirectory(
                              resource.category.id,
                              `?search=${search}`
                            )
                          );
                        } else if (filter === "account") {
                          dispatch(
                            Actions.loadBills(
                              resource.company,
                              resource.category.id,
                              `?resource_controller_id=${
                                controller.id
                              }&controller_purpose=a&start_date=${
                                date.startDate
                              }&end_date=${date.endDate}${
                                status && `&rbgs=${status}`
                              }`
                            )
                          );
                        } else if (filter === "transaction") {
                          dispatch(
                            Actions.loadBillables(
                              resource.company,
                              resource.category.id,
                              `?resource_id=${resource.id}&start_date=${date.startDate}&end_date=${date.endDate}`
                            )
                          );
                        }
                      }}
                    >
                      Filter Result
                    </Button>
                    <Button
                      onClick={() => {
                        if (filter === "violations") {
                          dispatch(Actions.loadViolation(resource.id, ``));
                        } else if (filter === "violations-board") {
                          dispatch(
                            Actions.loadBoardViolation(
                              resource.id,
                              controller.id,
                              ``
                            )
                          );
                        } else if (filter === "acc") {
                          dispatch(
                            Actions.loadAccOrders(
                              resource.company,
                              `?order_type_id=1c133804-3264-43b2-a2c3-02a05c87c205`
                            )
                          );
                        } else if (filter === "acc-board") {
                          dispatch(
                            Actions.loadBoardAccOrders(
                              resource.company,
                              `?order_type_id=1c133804-3264-43b2-a2c3-02a05c87c205`
                            )
                          );
                        } else if (filter === "invoice") {
                          dispatch(
                            Actions.loadInvoices(
                              resource.id,
                              `?controller_id=${controller.id}`
                            )
                          );
                        } else if (filter === "action") {
                          dispatch(Actions.loadActionItems(controller.id, ``));
                        } else if (filter === "work") {
                          dispatch(
                            Actions.loadWorkOrders(
                              resource.company,
                              `?order_type_id=fb364b27-e471-4426-a6b2-f557a50e425e`
                            )
                          );
                        } else if (filter === "work-board") {
                          dispatch(
                            Actions.loadBoardWorkOrders(
                              resource.company,
                              `?order_type_id=fb364b27-e471-4426-a6b2-f557a50e425e`
                            )
                          );
                        } else if (filter === "directory") {
                          dispatch(
                            Actions.loadDirectory(resource.category.id, ``)
                          );
                        } else if (filter === "account") {
                          dispatch(
                            Actions.loadBills(
                              resource.company,
                              resource.category.id,
                              `?resource_controller_id=${controller.id}&controller_purpose=a`
                            )
                          );
                        } else if (filter === "transaction") {
                          dispatch(
                            Actions.loadBillables(
                              resource.company,
                              resource.category.id,
                              `?resource_id=${resource.id}`
                            )
                          );
                        }
                      }}
                    >
                      Reset Result
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </Popover.Panel>
        </Popover>
      )}
      <div className="mb-4">
        <BasicInputSolid
          label="Search"
          placeholder="Type to search..."
          onChange={(e: any) => {
            if (filter === "violations") {
              dispatch(
                Actions.loadViolation(
                  resource.id,
                  controller.id,
                  `&search=${e.target.value}`
                )
              );
            } else if (filter === "violations-board") {
              dispatch(
                Actions.loadBoardViolation(
                  resource.id,
                  controller.id,
                  `&search=${e.target.value}`
                )
              );
            } else if (filter === "acc") {
              dispatch(
                Actions.loadAccOrders(
                  resource.company,
                  `?order_type_id=1c133804-3264-43b2-a2c3-02a05c87c205&search=${e.target.value}`
                )
              );
            } else if (filter === "acc-board") {
              dispatch(
                Actions.loadBoardAccOrders(
                  resource.company,
                  `?order_type_id=1c133804-3264-43b2-a2c3-02a05c87c205&search=${e.target.value}`
                )
              );
            } else if (filter === "invoice") {
              dispatch(
                Actions.loadInvoices(
                  resource.id,
                  `?controller_id=${controller.id}&search=${e.target.value}`
                )
              );
            } else if (filter === "action") {
              dispatch(
                Actions.loadActionItems(
                  controller.id,
                  `?search=${e.target.value}`
                )
              );
            } else if (filter === "work") {
              dispatch(
                Actions.loadWorkOrders(
                  resource.company,
                  `?order_type_id=fb364b27-e471-4426-a6b2-f557a50e425e&search=${e.target.value}`
                )
              );
            } else if (filter === "work-board") {
              dispatch(
                Actions.loadBoardWorkOrders(
                  resource.company,
                  `?order_type_id=fb364b27-e471-4426-a6b2-f557a50e425e&search=${e.target.value}`
                )
              );
            } else if (filter === "directory") {
              dispatch(
                Actions.loadDirectory(
                  resource.category.id,
                  `?search=${e.target.value}`
                )
              );
            } else if (filter === "account") {
              dispatch(
                Actions.loadBills(
                  resource.company,
                  resource.category.id,
                  `?resource_controller_id=${controller.id}&controller_purpose=a&search=${e.target.value}`
                )
              );
            } else if (filter === "transaction") {
              dispatch(
                Actions.loadBillables(
                  resource.company,
                  resource.category.id,
                  `?resource_id=${resource.id}&search=${e.target.value}`
                )
              );
            } else if (filter === "vendor") {
              dispatch(
                Actions.loadVendors(
                  resource.company,
                  e.target.value.length > 0 ? `?search=${e.target.value}` : ""
                )
              );
            }

            setSearch(e.target.value);
          }}
        />
      </div>
    </div>
  );
};
export default Filter;
