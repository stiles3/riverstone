import { Dispatch, useState } from "react";
import FullModal from "../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import BasicInputSolid from "../components/Inputs/BasicInputSolid";
import ButtonSmallSolid from "../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import { toast } from "react-toastify";
import BasicSelectInputSolid from "../components/Inputs/BasicSelectInputSolid";

const AddActionItems = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.action.loading);
  const actionCats = useSelector((state: any) => state.action.actionCats);
  const controller = useSelector((state: any) => state.auth.controller);

  const [payload, setPayload] = useState({
    content: "",
    item_category_id: "",
    status: "",
    due_date: null,
  });

  const onSubmit = () => {
    if (!payload.content) {
      toast("Content field is empty");
    } else if (!payload.item_category_id) {
      toast("Categories is important");
    } else if (!payload.due_date) {
      toast("Due date is important");
    } else if (!payload.status) {
      toast("Status is important");
    } else {
      dispatch(
        Actions.addActionItems(
          controller.id,
          { ...payload, controller_id: controller.id },
          () => {
            toast.success("A new action item has been created", {
              position: "top-right",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });
            setIsOpen(false);
          },
          (err: any) => {
            toast.warning(
              err.non_field_errors
                ? err.non_field_errors[0]
                : "an error orccured while creating action items",
              {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
              }
            );
          }
        )
      );
    }
  };

  return (
    <FullModal isOpen={isOpen}>
      <button
        className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-red-600 hover:text-gray-700 focus:outline-none z-50"
        onClick={() => {
          setIsOpen(false);
        }}
      >
        <AiOutlineClose size={24} />
      </button>
      <div className="relative flex flex-col items-center justify-center h-full">
        <div className="flex justify-end"></div>

        <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-[500px] bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0">
          <div className="flex justify-between w-full">
            <div>
              <h2 className="text-lg font-bold mb-2">New Action Items</h2>
            </div>

            <button
              className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-base text-red-600 hover:text-gray-700 focus:outline-none z-50"
              onClick={(e) => {
                e.preventDefault();

                setIsOpen(false);
              }}
            >
              close
            </button>
          </div>
          <div className="my-4">
            <BasicInputSolid
              label="Content"
              value={payload.content}
              onChange={(e: any) => {
                setPayload({ ...payload, content: e.target.value });
              }}
            />
            <div className="mb-3" />
            <BasicSelectInputSolid
              value={payload.item_category_id}
              label="Category"
              onChange={(e: any) => {
                setPayload({ ...payload, item_category_id: e.target.value });
              }}
            >
              {actionCats &&
                actionCats.results.map((item: any) => {
                  return <option value={item.id}>{item.title}</option>;
                })}
            </BasicSelectInputSolid>
            <div className="mb-3" />

            <BasicSelectInputSolid
              value={payload.status}
              label="Status"
              onChange={(e: any) => {
                setPayload({ ...payload, status: e.target.value });
              }}
            >
              <option value={"PENDING"}>PENDING</option>;
              <option value={"ON_HOLD"}>ON HOLD</option>;
              <option value={"IN_PROGRESS"}>IN PROGRESS</option>;
              <option value={"COMPLETED"}>COMPLETED</option>;
            </BasicSelectInputSolid>

            <div className="mb-3" />
            <BasicInputSolid
              type="date"
              label="Due Date"
              value={payload.due_date}
              onChange={(e: any) => {
                setPayload({ ...payload, due_date: e.target.value });
              }}
            />

            <div className="mb-6" />
            <div className="flex flex-col">
              <ButtonSmallSolid
                name={loading ? "Loading..." : "Submit"}
                action={() => {
                  onSubmit();
                }}
              />
              <div className="mb-3" />
              <ButtonSmallText
                name="Cancel"
                action={() => {
                  setIsOpen(false);
                }}
              />
            </div>
          </div>
        </form>
      </div>
    </FullModal>
  );
};
export default AddActionItems;
