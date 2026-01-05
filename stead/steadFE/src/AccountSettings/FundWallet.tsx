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
import BasicMoneyInputSolid from "../components/Inputs/BasicMoneyInputSolid";
import { closePaymentModal, useFlutterwave } from "flutterwave-react-v3";

const FundWallet = ({ isOpen, setIsOpen }: any) => {
  const user = useSelector((state: any) => state.auth.user);
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.work.loading);
  const intent = useSelector((state: any) => state.bill.walletIntent);

  const [payload, setPayload] = useState({ narration: "", amount: 0 });

  const stripePromise = loadStripe(
    "AQG1PiV7DfsUTxnGmxTs9kkYN3Tc4YBHNjqoRS0DB8LPpVa4hNUKsaVYLSDEL_wTdpPVUskW5vzQRtW6"
  );

  const appearance = {
    theme: "stripe",
  };
  const options = {
    clientSecret: intent && intent.payment_reference,
    appearance,
  };

  const onSubmit = () => {
    const workPayload = {
      vendor: "strp",
      amount: 100,
      target: "wd",
      // narration: payload.narration,
    };
    handleFlutterPayment({
      callback: (response) => {
        /*  dispatch(
                               Actions.completePayment(
                                 {
                                   payment_ref: response.transaction_id,
                                   system_ref: response.tx_ref,
                                 },
                                 () => {
                                   successMessage(
                                     `Your wallet has been credited with ${formatCurrency(
                                       amount
                                     )}`
                                   );
                                   navigate("/");
                                 },
                                 () => {
                                   errorMessage(
                                     "Error occured while funding wallet"
                                   );
                                 }
                               )
            ); */
      },
      onClose: () => {},
    });
    dispatch(
      Actions.intentWallet(
        workPayload,
        () => {
          // setIsOpen(false);
        },
        () => {}
      )
    );
  };
  const config = {
    public_key: import.meta.env.VITE_FLUTTERWAVE_PUBLIC_KEY,
    tx_ref: intent && intent.payment_reference,
    amount: intent && intent.amount,
    currency: "NGN",
    payment_options: "card,mobilemoney,ussd",
    customer: {
      email: user?.email,
      phone_number: user?.phone,
      name: user?.fullname,
    },
    customizations: {
      title: "Payment",
      description: "Payment ",
      logo: "https://st2.depositphotos.com/4403291/7418/v/450/depositphotos_74189661-stock-illustration-online-shop-log.jpg",
    },
  };

  const handleFlutterPayment = useFlutterwave(config);

  return (
    <FullModal isOpen={isOpen}>
      <button
        className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-red-600 hover:text-gray-700 focus:outline-none z-50"
        onClick={() => {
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
              <h2 className="text-lg font-bold mb-2">Fund wallet</h2>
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
                        dispatch(Actions.resetWalletIntentData());
                      }
                    });
                } else {
                  setIsOpen(false);
                  dispatch(Actions.resetWalletIntentData());
                }
              }}
            >
              close
            </button>
          </div>
          {intent && intent.payment_reference ? (
            <div className="grid grid-cols-1 gap-3 w-full">
              {/* @ts-ignore */}
              <Elements options={options} stripe={stripePromise}>
                <StripeComponent
                  setIsOpen={setIsOpen}
                  success={() => {
                    toast.success(
                      "Funding was succesful.Your account would be funded shortly",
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
                  error={() => {
                    toast.warning("an error orccured while funding wallet", {
                      position: "top-right",
                      autoClose: 5000,
                      hideProgressBar: false,
                      closeOnClick: true,
                      pauseOnHover: true,
                      draggable: true,
                      progress: undefined,
                    });
                  }}
                />
              </Elements>
            </div>
          ) : (
            <>
              <p className="text-lg">
                Please enter in the amount you want to fund your wallet with.
              </p>
              <p className="text-red-700 mt-2">
                Note: funds deposited can not be refunded and will be
                automatically charged for Association fees
              </p>
              <div className="my-4">
                <BasicMoneyInputSolid
                  label="Amount"
                  value={payload.amount}
                  type="number"
                  onChange={(e: any) => {
                    setPayload({ ...payload, amount: e.target.value });
                  }}
                />
                {/*    <BasicTexareaSolid
                  label="Narration"
                  placeholder="Type your narration here"
                  value={payload.narration}
                  onChange={(e: any) => {
                    setPayload({ ...payload, narration: e.target.value });
                  }}
                />
 */}
                <div className="mb-6" />
                <div className="flex flex-col">
                  <ButtonSmallSolid
                    name={loading ? "Loading..." : "Submit"}
                    action={() => {
                      onSubmit();
                    }}
                  />
                  <div className="mb-3" />
                  <ButtonSmallText
                    name="Cancel"
                    action={() => {
                      setIsOpen(false);
                      setPayload({ narration: "", amount: 0 });
                    }}
                  />
                </div>
              </div>
            </>
          )}{" "}
        </form>
      </div>
    </FullModal>
  );
};
export default FundWallet;
