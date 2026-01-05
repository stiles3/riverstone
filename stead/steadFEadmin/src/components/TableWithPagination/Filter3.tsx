import BasicInputSolid from "../Inputs/BasicInputSolid";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "react";
import * as Actions from "../../store/actions";
const Filter3: React.FC<any> = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const folder = useSelector((state: any) => state.doc.folder);

  return (
    <div className="relative w-full flex justify-between">
      {" "}
      <div className="mb-4">
        <BasicInputSolid
          label="Search"
          placeholder="Type to search..."
          onChange={(e: any) => {
            if ((e.target.value.length / 2) % 2 || e.target.value.length > 5) {
              dispatch(Actions.loadFiles(folder, `?search=${e.target.value}`));
            }
          }}
        />
      </div>
    </div>
  );
};
export default Filter3;
