import { Dispatch, useState } from "react";
import FullModal from "../components/Modal/FullModal";
import swal from "sweetalert2";
import { AiOutlineClose } from "react-icons/ai";
import ButtonSmallSolid from "../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import { toast } from "react-toastify";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import StripeComponent from "./StripeComponent";
import { formatCurrency } from "../utils/Helpers";

const MakePayment = ({ isOpen, setIsOpen, setMessage, setCurrPage }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.work.loading);
  const intent = useSelector((state: any) => state.bill.intent);
  const [proceed, setProceed] = useState(false);

  const stripePromise = loadStripe(
    "pk_live_51NXbPzDYrou3MJu5IAaNBBpI34d7a2cvN3j4ikpD3tOJWwk0UmuwJSBdFXQHBYe48x9zmBt7aJVxeitthKKZMCmX00sZeO9j5h"
  );

  const appearance = {
    theme: "stripe",
  };
  const options = {
    clientSecret: intent && intent.payment_reference,
    appearance,
  };

  return (
    <FullModal isOpen={isOpen}>
      <button
        className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-red-600 hover:text-gray-700 focus:outline-none z-50"
        onClick={() => {
          console.log("ad");
          setIsOpen(false);
        }}
      >
        <AiOutlineClose size={24} />
      </button>
      <div className="relative flex flex-col items-center justify-center h-full">
        <div className="flex justify-end"></div>

        <form className="relative z-10 sm:5/6 md:w-3/6 lg:w-[300px] xl:w-[300px] bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0">
          <div className="flex justify-between w-full">
            <div>
              <h2 className="text-lg font-bold mb-2">
                Pay bills({intent && intent.amount})
              </h2>
            </div>

            <button
              className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-base text-red-600 hover:text-gray-700 focus:outline-none z-50"
              onClick={(e) => {
                e.preventDefault();
                if (intent && intent.payment_reference) {
                  swal
                    .fire({
                      title:
                        "Are you sure you want to cancel this transaction ? ",
                      showCancelButton: true,
                      confirmButtonText: "Yes",
                      cancelButtonText: "No",
                    })
                    .then((result: any) => {
                      if (result.isConfirmed) {
                        setIsOpen(false);
                        setProceed(false);
                        dispatch(Actions.resetWalletIntentData());
                      }
                    });
                } else {
                  setIsOpen(false);
                  setProceed(false);
                  dispatch(Actions.resetWalletIntentData());
                }
              }}
            >
              close
            </button>
          </div>
          {intent && intent.payment_reference && (
            <div className="grid grid-cols-1 gap-3 w-full">
              {proceed ? (
                <>
                  {" "}
                  {/* @ts-ignore */}
                  <Elements options={options} stripe={stripePromise}>
                    <StripeComponent
                      setIsOpen={setIsOpen}
                      setMessage={setMessage}
                      setCurrPage={setCurrPage}
                      type="pay"
                      success={() => {
                        toast.success("Payment was succesful ", {
                          position: "top-right",
                          autoClose: 5000,
                          hideProgressBar: false,
                          closeOnClick: true,
                          pauseOnHover: true,
                          draggable: true,
                          progress: undefined,
                        });
                      }}
                      error={() => {
                        toast.warning(
                          "an error orccured while processing payment",
                          {
                            position: "top-right",
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                          }
                        );
                      }}
                    />
                  </Elements>
                </>
              ) : (
                <div>
                  <span className="text-xl">
                    You are about to pay:
                    <span className="font-bold">
                      {formatCurrency(intent.amount)} (Total Amount + 3% fee)
                    </span>{" "}
                    Do you want to proceed ?
                  </span>{" "}
                  <div className="flex flex-col mt-10">
                    <ButtonSmallSolid
                      name={loading ? "Loading..." : "Yes"}
                      action={() => {
                        setProceed(true);
                      }}
                    />
                    <div className="mb-3" />
                    <ButtonSmallText
                      name="No"
                      action={() => {
                        dispatch(Actions.resetWalletIntentData());
                        setIsOpen(false);
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}{" "}
        </form>
      </div>
    </FullModal>
  );
};
export default MakePayment;
