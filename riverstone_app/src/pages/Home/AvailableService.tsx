import Container from "../../components/Container";

const AvailableService = () => {
  return (
    <div className="bg-[#395261] pt-[110px] pb-[80px] flex justify-center">
      <Container>
        <h4 className="font-Inter text-[40px] font-bold text-center text-[#F2F8FB]">
          Available Services.
        </h4>
        <div className="flex  mt-[91px] justify-center">
          <div className="flex flex-col col justify-center items-center px-[72px]">
            <img src="/document.svg" width={50} />
            <div className="mt-6 text-center">
              <h6 className="text-[#F2F8FB] font-bold text-xl">
                View Document History
              </h6>
              <p className="text-base mt-2 font-Inter">
                Lorem ipsum dolor sit amet <br /> consectetur. Morbi gravida{" "}
                <br />
                pulvinar amet a ipsum.
              </p>
            </div>
          </div>
          <div className="flex flex-col col justify-center items-center px-[72px]">
            <img src="/credit-card.svg" width={50} />
            <div className="mt-6 text-center">
              <h6 className="text-[#F2F8FB] font-bold text-xl">Make Payment</h6>
              <p className="text-base mt-2 font-Inter">
                Lorem ipsum dolor sit amet <br /> consectetur. Morbi gravida{" "}
                <br />
                pulvinar amet a ipsum.
              </p>
            </div>
          </div>
        </div>
        <div className="flex  mt-[112px] justify-center">
          <div className="flex flex-col col justify-center items-center px-[72px]">
            <img src="/calendar.svg" width={50} />
            <div className="mt-6 text-center">
              <h6 className="text-[#F2F8FB] font-bold text-xl">
                View Calendar
              </h6>
              <p className="text-base mt-2 font-Inter">
                Lorem ipsum dolor sit amet <br /> consectetur. Morbi gravida{" "}
                <br />
                pulvinar amet a ipsum.
              </p>
            </div>
          </div>
          <div className="flex flex-col col justify-center items-center px-[72px]">
            <img src="/home.svg" width={50} />
            <div className="mt-6 text-center">
              <h6 className="text-[#F2F8FB] font-bold text-xl">
                Architectural Request
              </h6>
              <p className="text-base mt-2 font-Inter">
                Lorem ipsum dolor sit amet <br /> consectetur. Morbi gravida{" "}
                <br />
                pulvinar amet a ipsum.
              </p>
            </div>
          </div>
          <div className="flex flex-col col justify-center items-center px-[72px]">
            <img src="/work-order.svg" width={50} />
            <div className="mt-6 text-center">
              <h6 className="text-[#F2F8FB] font-bold text-xl">
                Submit Work Order
              </h6>
              <p className="text-base mt-2 font-Inter">
                Lorem ipsum dolor sit amet <br /> consectetur. Morbi gravida{" "}
                <br />
                pulvinar amet a ipsum.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};
export default AvailableService;
