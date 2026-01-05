const Footer = () => {
  return (
    <footer className="bg-white py-6 text-[#2C404B] pt-[170px] pb-[74px]">
      <div className="max-w-[86rem] mx-auto px-4 sm:px-6 lg:px-8">
        {/* First row */}
        <div className="flex flex-wrap justify-between mb-4">
          <div className="w-full sm:w-auto mb-4 sm:mb-0">
            <div className="flex  flex-col">
              <div className="flex-shrink-0">
                <a
                  href="/"
                  className="text-[#2C404B] hover:text-[#ffedd4] text-base font-bold font-Inter "
                >
                  <img width={80} src={import.meta.env.VITE_APP_NAME} />
                </a>
              </div>
              <p className="text-base font-Inter font-normal mt-4"></p>
              <p className="text-base font-Inter font-normal mt-4">
                12A, Lanre Olumide Street, Idado Estate Lekki,
              </p>
              <p className="text-base font-Inter font-normal mt-4">
                Lagos, Nigeria.
              </p>
            </div>
          </div>
          <div className="w-full sm:w-auto">
            {" "}
            <div className="flex  flex-col">
              <p className="text-base font-Inter font-normal mt-4">
                For more information, send a mail to:
              </p>

              <p className="text-base font-Inter font-normal mt-4">
                info@stead.ng
              </p>
            </div>
          </div>
        </div>

        {/* Second row */}
        <div className="flex justify-between">
          <div className="w-full sm:w-auto mb-4 sm:mb-0">
            <p className="text-xs font-Inter font-normal mt-4"></p>
          </div>
          <div className="w-full sm:w-auto mb-4 sm:mb-0">
            <p className="text-xs font-Inter font-normal mt-4">
              Powered by Salem Realestate
            </p>
          </div>
          <div className="w-full sm:w-auto">
            <div className="flex justify-between w-full gap-8">
              <a className="text-xs font-Inter font-normal mt-4 text-[#2C404B] hover:text-[#ffedd4]"></a>
              <a className="text-xs font-Inter font-normal mt-4 text-[#2C404B] hover:text-[#ffedd4]"></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
