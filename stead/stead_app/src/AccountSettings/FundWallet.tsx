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
import StripeComponent from "../MakePayment/StripeComponent";
import BasicMoneyInputSolid from "../components/Inputs/BasicMoneyInputSolid";
import { formatCurrency } from "../utils/Helpers";
import { useFlutterwave } from "flutterwave-react-v3";
import { Button } from "../components/Buttons";

const FundWallet = ({ isOpen, setIsOpen }: any) => {
  const user = useSelector((state: any) => state.auth.user);
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.bill.loading);
  const intent = useSelector((state: any) => state.bill.walletIntent);

  const [payload, setPayload] = useState<any>({ narration: "", amount: "" });
  const [proceed, setProceed] = useState(false);

  const stripePromise = loadStripe(
    import.meta.env.VITE_STRIPE_PUBLIC_KEY as string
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
          {intent && intent.payment_reference ? (
            <div className="grid grid-cols-1 gap-3 w-full">
              {proceed ? (
                <>
                  {" "}
                  {/* @ts-ignore */}
                  <Elements options={options} stripe={stripePromise}>
                    <StripeComponent
                      setIsOpen={setIsOpen}
                      setMessage={() => {}}
                      setCurrPage={() => {}}
                      type="wal"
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
                        toast.warning(
                          "an error orccured while funding wallet",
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
                        //  setProceed(true);
                        handleFlutterPayment({
                          callback: () => {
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
                  <Button
                    loading={loading}
                    onClick={() => {
                      onSubmit();
                    }}
                  >
                    Submit
                  </Button>
                  <div className="mb-3" />
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setIsOpen(false);
                      setPayload({ narration: "", amount: 0 });
                    }}
                  >
                    Cancel
                  </Button>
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
