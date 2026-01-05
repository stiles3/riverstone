import { Dispatch, useState } from "react";
import FullModal from "../../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import BasicTexareaSolid from "../../components/Inputs/BasicTexareaSolid";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import { toast } from "react-toastify";

const AddComment = ({ isOpen, setIsOpen }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const work = useSelector((state: any) => state.work.work);
  const user = useSelector((state: any) => state.auth.user);
  const loading = useSelector((state: any) => state.work.loading);
  const resource = useSelector((state: any) => state.auth.resource);

  const [payload, setPayload] = useState({ content: "" });

  const onSubmit = () => {
    const workPayload = {
      content: payload.content,
      work_order: work.id,
      user: user.id,
    };
    dispatch(
      Actions.addWorkComment(
        workPayload,
        resource.company,
        work.id,
        () => {
          toast.success("A new comment has been added to this work order", {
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
              : "an error orccured while adding a comment",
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
  };

  return (
    <FullModal isOpen={isOpen}>
      <button
        className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-red-600 hover:text-gray-700 focus:outline-none z-50"
        onClick={() => {
          console.log("ad");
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
              <h2 className="text-lg font-bold mb-2">Add comment</h2>
            </div>

            <button
              className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-base text-red-600 hover:text-gray-700 focus:outline-none z-50"
              onClick={(e) => {
                e.preventDefault();
                console.log("ad");
                setIsOpen(false);
              }}
            >
              close
            </button>
          </div>
          <div className="my-4">
            <BasicTexareaSolid
              label="Comment"
              placeholder="Type your comment here"
              value={payload.content}
              onChange={(e: any) => {
                setPayload({ ...payload, content: e.target.value });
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
                  setPayload({ content: "" });
                }}
              />
            </div>
          </div>
        </form>
      </div>
    </FullModal>
  );
};
export default AddComment;
