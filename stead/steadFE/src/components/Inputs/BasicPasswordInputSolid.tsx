import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const BasicPasswordInputSolid = ({ label, value, onChange }: any) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePassword = (e: any) => {
    e.preventDefault();
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  return (
    <div>
      <label className="text-[#171717] text-base">{label}</label>
      <div className="relative mt-2">
        <input
          className="bg-[#F2F8FB] border-[#ffedd4] border-[1px] h-12 rounded-[4px] w-full text-[#171717] px-2 pr-10"
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={onChange}
        />
        <button
          className="absolute right-2 top-2 h-8 w-8 flex items-center justify-center bg-transparent rounded-full border-none"
          onClick={handleTogglePassword}
        >
          {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
        </button>
      </div>
    </div>
  );
};

export default BasicPasswordInputSolid;
