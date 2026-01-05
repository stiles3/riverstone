import { useState } from "react";
import ButtonSmallSolid from "../Buttons/ButtonSmallSolid";
import ButtonSmallOutline2 from "../Buttons/ButtonSmallOutline2";
import { useNavigate } from "react-router-dom";

const NavbarDark = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-transparent w-full h-auto absolute top-0 z-50">
      <div className="max-w-[86rem] mx-auto pt-[30px] px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <a
                href="/"
                className="text-[#4C6E81] text-base font-bold font-Inter hover:text-[#7EB7D7]"
              >
                <div>
                  <div className="font-black text-4xl">SALEM</div>
                  <div className="font-light text-xl tracking-widest">
                    RESIDENCE
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex items-center">
              <a
                href="/"
                className={
                  "px-3 py-2 rounded-md text-base font-[400] text-[#686868] hover:text-[#7EB7D7]"
                }
              >
                Home
              </a>
              <a
                href="/"
                className="px-3 py-2 pl-[45px] rounded-md text-base font-[400] text-[#686868] hover:text-[#7EB7D7]"
              >
                Contact
              </a>
              <a
                href="/quick_payment"
                className="px-3 py-2 pl-[45px] rounded-md text-base font-[400] text-[#686868] hover:text-[#7EB7D7]"
              >
                Quick Payment
              </a>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex gap-[14px] items-center">
              <ButtonSmallOutline2
                name={"Sign in"}
                action={() => {
                  navigate("/signin");
                }}
              />
              <ButtonSmallSolid
                name={"Register"}
                action={() => {
                  navigate("/signup");
                }}
              />
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              type="button"
              onClick={toggleNavbar}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:bg-gray-700 focus:text-white transition duration-150 ease-in-out"
              aria-label="Toggle menu"
            >
              <svg
                className={`h-6 w-6 ${isOpen ? "hidden" : "block"}`}
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <svg
                className={`h-6 w-6 ${isOpen ? "block" : "hidden"}`}
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div
        className={`md:hidden ${
          isOpen ? "block" : "hidden"
        } bg-slate-400 rounded-b-lg`}
      >
        <div className="px-2 pt-2 pb-3 sm:px-3">
          <a
            href="/"
            className="block px-3 py-2 rounded-md text-base font-medium hover:text-[#7EB7D7] text-white  hover:bg-gray-700"
          >
            Go back
          </a>
        </div>
      </div>
    </nav>
  );
};

export default NavbarDark;
