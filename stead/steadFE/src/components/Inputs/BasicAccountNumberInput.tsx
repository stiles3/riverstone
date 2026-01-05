import { Dispatch, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";

const BasicAccountNumberInput = ({
  label,
  value,
  onChange,
  type = "text",
  className = "mt-2",
  placeholder = "",
}: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.app.loading);
  const searchList = useSelector((state: any) => state.app.searchList);
  const key = useSelector((state: any) => state.app.key);
  useEffect(() => {
    dispatch(Actions.searchUser("9d096ee7-e505-4111-82d4-a28b13c94408", value));
  }, [value]);
  return (
    <div>
      <label className=" text-[#171717] text-base">{label}</label>
      <input
        className={
          " bg-[#F2F8FB] border-[#ffedd4] border-[1px] h-12 rounded-[4px] w-full text-[#171717] px-2 " +
          className
        }
        value={value}
        type={type}
        placeholder={placeholder}
        onChange={onChange}
      />
      <div className="mt-2" />
      <label className=" text-[#171717] text-base mt-2">
        {loading || !searchList
          ? "..."
          : key === "account_number"
          ? searchList.account_number
          : searchList.resources[0].name}
      </label>
    </div>
  );
};
export default BasicAccountNumberInput;
