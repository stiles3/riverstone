const Footer = () => {
  return (
    <footer className="bg-white text-[#2C404B] pt-[170px] pb-[34px]">
      <div className="max-w-[86rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-xs m-auto py-1 flex items-center space-x-2 justify-center">
          For more information, send a mail to:{"  "}
          <a href="mailto:      info@riverstone2.condos">
            {"  "}
            info@riverstone2.condos
          </a>
        </div>
        <div className="text-xs m-auto py-1 flex items-center space-x-2 justify-center">
          10855 Meadowglen Lane
        </div>
        <div className="text-xs m-auto py-1 flex items-center space-x-2 justify-center">
          Houston,Texas, 77042
        </div>
        <div className="text-xs m-auto py-1 flex items-center space-x-2 justify-center">
          <a href="/refund_policy">Refund Policy</a>
          <div>|</div>
          <a href="/policy">Privacy Policy</a>
        </div>
        <div className="text-xs m-auto pt-4 pb-2 flex flex-col justify-center">
          <div className="text-center ">
            Copyright © 2024{" "}
            <span className="text-[#000046]">
              River Stone II Owners Association, Inc. All rights reserved
            </span>
          </div>
          <div className="text-center ">Powered by Maitech Technology LLC</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
