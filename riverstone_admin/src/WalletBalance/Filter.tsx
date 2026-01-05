import BasicInputSolid from "../components/Inputs/BasicInputSolid";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, useState } from "react";
import * as Actions from "../store/actions";
import ButtonSmallSolid2 from "../components/Buttons/ButtonSmallSolid2";

const Filter: React.FC<any> = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const resource = useSelector((state: any) => state.auth.resource);

  const [search, setSearch] = useState("");
  return (
    <div className="relative w-full flex justify-between">
      {" "}
      <div className="mb-4 flex space-x-3">
        <BasicInputSolid
          label="Search"
          placeholder="Type to search..."
          onChange={(e: any) => {
            setSearch(e.target.value);
          }}
        />
        <ButtonSmallSolid2
          name="Search"
          action={() => {
            dispatch(Actions.getWalletBalance(resource.category.id, search));
          }}
        />
      </div>
    </div>
  );
};
export default Filter;
