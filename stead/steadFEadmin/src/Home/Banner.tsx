import { FaDoorOpen } from "react-icons/fa";
import { GiTakeMyMoney } from "react-icons/gi";
import { useNavigate } from "react-router-dom";
const Banner = () => {
  const navigate = useNavigate();
  return (
    <div className="relative">
      <img src="/bg.jpg" alt="Background" className="w-full h-screen  " />
      <div className="absolute inset-0 flex items-center justify-center flex-col text-center">
        <div className=" mt-32 md:mt-10 lg:mt-24">
          <h1 className="text-4xl  lg:text-7xl font-bold text-[#F2F8FB] mb-4 font-Inter">
            Welcome to Riverstone II
          </h1>
          <p className="text-sm lg:text-xl font-normal text-[#F2F8FB] font-Inter mb-10">
            Please click the link below to log in and access your account.
          </p>
        </div>

        <div className=" gap-10 sm:gap-28 mt-10 mx-4 md:mx-10  md:grid-cols-2 grid lg:grid-cols-2 flex-col justify-center">
          <div
            onClick={() => {
              navigate("/signin");
            }}
            className="cursor-pointer  flex flex-col bg-[#00000050] border-[#ffffff40] border-8  text-white rounded-lg hover:border-[#7EB7D7]"
          >
            <div className="flex p-4">
              <div className="hidden lg:block w-2/5">
                <FaDoorOpen className="text-6xl" />
              </div>
              <div className="text-left flex flex-col justify-start items-start">
                <div className="mb-3">
                  <span className="font-bold text-[28px] sm:text-[36px]">
                    Account Login
                  </span>
                </div>
                <p>
                  Click here to login using credentials generated for you or
                  your email and password
                </p>
                <div
                  className="py-2 hidden  w-full md:flex justify-end px-3 cursor-pointer"
                  onClick={() => {
                    navigate("/signin");
                  }}
                >
                  <span className="font-normal text-lg">
                    <img src="/click_here.svg" alt="Click Here" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div
            onClick={() => {
              navigate("/quick_payment");
            }}
            className="cursor-pointer flex flex-col bg-[#00000050] border-[#ffffff40] border-8  text-white items-center rounded-lg hover:border-[#7EB7D7]"
          >
            <div className="flex p-4 w-full">
              <div className="hidden lg:block w-2/5">
                <GiTakeMyMoney className="text-6xl" />
              </div>
              <div className="text-left flex flex-col justify-start items-start">
                <div className="mb-3">
                  <span className="font-bold text-[28px] sm:text-[36px]">
                    Quick Payment
                  </span>
                </div>
                <p>Direct link to pay your dues, orders, violations.</p>
              </div>
            </div>
            <div
              className="  hidden md:flex py-2 w-full  justify-end px-3 cursor-pointer"
              onClick={() => {
                navigate("/quick_payment");
              }}
            >
              <span className="font-normal text-lg">
                <img src="/click_here.svg" alt="Click Here" />
              </span>
            </div>
          </div>

          {/*  <div
            onClick={() => {
              navigate("/signup");
            }}
            className="cursor-pointer flex flex-col bg-[#00000050] border-[#ffffff40] border-8  text-white items-center rounded-lg hover:border-[#7EB7D7]"
          >
            <div className="flex p-4">
              <div className="hidden lg:block w-[30%]">
                <LuClipboardEdit className="text-6xl" />
              </div>
              <div className="text-left flex flex-col justify-start items-start">
                <div className="mb-3">
                  <span className="font-bold text-[28px] sm:text-[36px]">
                    Account Registration
                  </span>
                </div>
                <p>Register if you don't have login credentials</p>
              </div>
            </div>
            <div
              className=" hidden md:flex py-2 w-full  justify-end px-3 cursor-pointer"
              onClick={() => {
                navigate("/signup");
              }}
            >
              <span className="font-normal text-lg">
                <img src="/click_here.svg" alt="Click Here" />
              </span>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
};
export default Banner;
