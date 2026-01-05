import Container2 from "../components/Container2";
import Footer from "../components/Footer";
import NavbarDark from "../components/NavbarDark";
import QuickForm from "./QuickForm";

const QuickPayment = () => {
  return (
    <div className="w-100 h-screen">
      <NavbarDark />
      <Container2>
        <div className="flex flex-col justify-end mt-2  xl:justify-center items-end relative h-full">
          <div className="text-[#2C404B] w-full flex flex-col justify-center">
            <h4 className="font-Inter text-[24px] font-medium mb-6 text-center">
              Quick Payment
            </h4>
            <p className="font-Inter text-sm font-normal text-[#686868]">
              Quickly submit payments for HOA fees or other charges without
              navigating through various sections of the Riverstone II Condos
              Dashboard, streamlining the payment process
            </p>
            <div className="py-10">
              <hr />
            </div>
          </div>
          <QuickForm />
        </div>
      </Container2>
      <Footer />
    </div>
  );
};
export default QuickPayment;
