import { Dispatch, useState } from "react";
import { useDispatch } from "react-redux";
import * as Actions from "../store/actions";

const PopupMenu = ({ item, setIsOpen5, setIsOpen2 }: any) => {
  const dispatch: Dispatch<any> = useDispatch();

  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="">
      <button
        onClick={toggleMenu}
        className="p-2 focus:outline-none focus:ring focus:border-blue-300"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
        </svg>
      </button>
      {isOpen && (
        <div className="absolute z-50 right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg">
          <ul className="py-2">
            <li
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                dispatch(
                  Actions.loadResourceOwners(
                    item.id,
                    item.company,
                    () => {},
                    () => {}
                  )
                );
                setIsOpen5(true);
                setIsOpen(false);
                dispatch(Actions.setResource(item));
              }}
            >
              View Owners
            </li>
            <li
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                /*  dispatch(
                  Actions.loadResourceOwners(
                    item.id,
                    () => {},
                    () => {}
                  )
                ); */
                setIsOpen2(true);
                setIsOpen(false);
                dispatch(Actions.setResource(item));
              }}
            >
              Add a Owners
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default PopupMenu;
