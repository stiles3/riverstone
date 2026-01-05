import { useState } from "react";
import Banner from "../../Overview/Banner";

const Dashbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-[#395261] w-full h-auto absolute top-0 z-50">
      <div className="max-w-[86rem] mx-auto pt-[30px] px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <a
                href="/"
                className="text-[#F2F8FB] text-base font-bold font-Inter hover:text-[#7EB7D7]"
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
                href="/rs2admin/overview"
                className={
                  "px-2 py-2 rounded-md text-base font-[400] text-[#F2F8FB] hover:text-[#7EB7D7]"
                }
              >
                Dashboard
              </a>
              <a
                href="/"
                className="px-2 py-2 pl-[45px] rounded-md text-base font-[400] text-[#F2F8FB] hover:text-[#7EB7D7]"
              >
                Board
              </a>
              <a
                href="/"
                className="px-2 py-2 pl-[45px] rounded-md text-base font-[400] text-[#F2F8FB] hover:text-[#7EB7D7]"
              >
                Account Information
              </a>
              <a
                href="/"
                className="px-2 py-2 pl-[45px] rounded-md text-base font-[400] text-[#F2F8FB] hover:text-[#7EB7D7]"
              >
                Payment Assessment
              </a>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex gap-[14px] items-center">
              <div>
                <img src={"/alarm_unnoticed.svg"} />
              </div>
              <div className="flex ml-9">
                <img src="./avatar.png" />
                <div className="mx-5">
                  <h5 className="font-medium text-base">Seyi Olalemi</h5>
                  <span className="font-normal text-sm">Home Owner</span>
                </div>
                <img src="/chevron_down.svg" />
              </div>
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
        <Banner />
      </div>
      <div className={`md:hidden ${isOpen ? "block" : "hidden"}`}>
        <div className="px-2 pt-2 pb-3 sm:px-3">
          <a
            href="/"
            className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-white hover:bg-gray-700"
          >
            Link 1
          </a>
          <a
            href="/"
            className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-white hover:bg-gray-700"
          >
            Link 2
          </a>
          <a
            href="/"
            className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-white hover:bg-gray-700"
          >
            Link 3
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Dashbar;
