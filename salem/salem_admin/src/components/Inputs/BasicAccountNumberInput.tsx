import { Dispatch, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import { formatAccountRes, formatCurrency } from "../../utils/Helpers";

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
  const resource = useSelector((state: any) => state.auth.resource);
  const searchList = useSelector((state: any) => state.app.searchList);
  const [selectedOption, setSelectedOption] = useState(""); // Initial selected option
  const [sorted, setSorted] = useState<any>(null);

  const handleOptionChange = (event: any) => {
    setSelectedOption(event.target.value);
    dispatch(Actions.setKey(event.target.value));
  };

  useEffect(() => {
    if (searchList) {
      setSorted(formatAccountRes(searchList));
    }
  }, [searchList]);

  useEffect(() => {
    if (value && resource) {
      dispatch(Actions.searchUser(resource.category.id, value));
    }
  }, [value, resource]);
  return (
    <div>
      <label className=" text-[#171717] text-base">{label}</label>
      <input
        className={
          " bg-[#F2F8FB] border-[#7EB7D7] border-[1px] h-12 rounded-[4px] w-full text-[#171717] px-2 " +
          className
        }
        value={value}
        type={type}
        placeholder={placeholder}
        onChange={onChange}
      />
      <div className="mt-2" />
      <label className=" text-[#171717] text-base mt-2">
        {loading || !searchList ? (
          "..."
        ) : (
          <div>
            <label className="block text-gray-700">
              Choose account to fund :
            </label>
            <div className="mt-2 grid grid-cols-2">
              {sorted &&
                Object.keys(sorted).map((item: any, idx: any) => {
                  return (
                    <label key={idx} className="inline-flex items-center mr-4">
                      <input
                        type="radio"
                        value={item}
                        checked={selectedOption === item}
                        onChange={handleOptionChange}
                        className="form-radio text-blue-500"
                      />
                      <span className="ml-2">
                        {sorted[item].unit
                          ? sorted[item].unit
                          : sorted[item].account_number}
                        ({formatCurrency(sorted[item].amount)})
                      </span>
                    </label>
                  );
                })}

              {/* Add more radio buttons as needed */}
            </div>

            <p className="mt-4">Selected option: {selectedOption}</p>
          </div>
        )}
      </label>
    </div>
  );
};
export default BasicAccountNumberInput;
