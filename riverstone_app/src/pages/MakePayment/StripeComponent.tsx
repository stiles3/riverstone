import { useState, useEffect, Dispatch } from "react";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";

import {
  PaymentElement,
  LinkAuthenticationElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import * as Actions from "../../store/actions";

interface StripeField {
  setCurrPage: any;
  setIsOpen: any;
  setMessage: any;
  type: string;
  success: any;
  error: any;
}
const StripeComponent = ({
  setCurrPage,
  setIsOpen,
  setMessage,
  type,
  success,
  error,
}: StripeField) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const dispatch: Dispatch<any> = useDispatch();

  const [email, setEmail] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [paymentIntent, setPaymentIntent] = useState<any>(null);

  const handleSuccess = (type: any) => {
    setMessage("Payment succeeded!");
    setIsOpen(false);
    success();
    if (type === "pay") {
      setCurrPage(3);
      navigate("/payment");
    } else {
      dispatch(Actions.resetWalletIntentData());
    }
  };
  const handleProcessing = (type: any) => {
    setMessage("Payment succeeded!");
    success();
    if (type === "pay") {
      setMessage("Your payment is processing.");
      setCurrPage(3);
      navigate("/payment");
      toast("Your payment is processing.");
    } else {
      setIsOpen(false);
      dispatch(Actions.resetWalletIntentData());
      setMessage("Your payment is processing.");
      toast("Your payment is processing.");
    }
  };
  useEffect(() => {
    if (!stripe) {
      return;
    }
    console.log(email);
    /*      const clientSecret = new URLSearchParams(window.location.search).get(
      "payment_intent_client_secret"
    ); */

    if (!paymentIntent) {
      return;
    }

    stripe
      .retrievePaymentIntent(paymentIntent)
      .then(({ paymentIntent }: any) => {
        console.log(paymentIntent);
        switch (paymentIntent.status) {
          case "succeeded":
            handleSuccess(type);
            break;
          case "processing":
            handleProcessing(type);
            break;
          case "requires_payment_method":
            setMessage("Your payment was not successful, please try again.");
            toast("Your payment was not successful, please try again.");
            break;
          default:
            setMessage("Something went wrong.");
            error();
            break;
        }
      })
      .catch((err: any) => {
        console.log(err);
      });
  }, [stripe, paymentIntent]);

  const handleSubmit = async () => {
    if (!stripe || !elements) {
      // Stripe.js hasn't yet loaded.
      // Make sure to disable form submission until Stripe.js has loaded.
      return;
    }

    setIsLoading(true);

    const intent: any = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // Make sure to change this to your payment completion page
        return_url: "",
      },
      redirect: "if_required",
    });
    console.log("Intent:::", intent);
    setPaymentIntent(
      intent.paymentIntent
        ? intent.paymentIntent.client_secret
        : intent.error.payment_intent.client_secret
    );

    // This point will only be reached if there is an immediate error when
    // confirming the payment. Otherwise, your customer will be redirected to
    // your `return_url`. For some payment methods like iDEAL, your customer will
    // be redirected to an intermediate site first to authorize the payment, then
    // redirected to the `return_url`.
    /*  if (error.type === "card_error" || error.type === "validation_error") {
      setMessage(error.message);
    } else {
      setMessage("An unexpected error occurred.");
    } */

    setIsLoading(false);
  };

  const paymentElementOptions = {
    layout: "tabs",
  };

  return (
    <div className="w-full mt-4 flex flex-col justify-end">
      <LinkAuthenticationElement
        id="link-authentication-element"
        onChange={(e: any) => setEmail(e.target.value)}
      />
      {/* @ts-ignore */}
      <PaymentElement id="payment-element" options={paymentElementOptions} />
      <ButtonSmallSolid
        name={isLoading ? "Processing..." : `Process Payment`}
        disabled={isLoading}
        className="w-5/5 mt-4"
        action={() => {
          handleSubmit();
        }}
      />
    </div>
  );
};
export default StripeComponent;
