import { useState, useEffect, Dispatch } from "react";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";

import {
  PaymentElement,
  useStripe,
  useElements,
  LinkAuthenticationElement,
} from "@stripe/react-stripe-js";
import { useDispatch } from "react-redux";
import * as Actions from "../../store/actions";

const StripeComponent = ({ setIsOpen, success, error }: any) => {
  const stripe = useStripe();
  const elements = useElements();
  const dispatch: Dispatch<any> = useDispatch();
  const [message, setMessage] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [paymentIntent, setPaymentIntent] = useState<any>(null);

  useEffect(() => {
    if (!stripe) {
      return;
    }
    console.log(message, email);
    /*      const clientSecret = new URLSearchParams(window.location.search).get(
      "payment_intent_client_secret"
    ); */

    if (!paymentIntent) {
      return;
    }
    console.log("here");
    stripe
      .retrievePaymentIntent(paymentIntent.client_secret)
      .then(({ paymentIntent }: any) => {
        console.log(paymentIntent);
        switch (paymentIntent.status) {
          case "succeeded":
            setMessage("Payment succeeded!");
            setIsOpen(false);
            dispatch(Actions.resetWalletIntentData());
            success();
            // setCurrPage(3);
            /*  dispatch(
              Actions.completeBill(
                {
                  system_ref: intent.system_reference,
                  payment_ref: intent.payment_reference,
                },
                () => {
              
                },
                () => {}
              )
            ); */

            break;
          case "processing":
            setMessage("Your payment is processing.");
            break;
          case "requires_payment_method":
            setMessage("Your payment was not successful, please try again.");
            setIsOpen(false);
            error();
            break;
          default:
            setMessage("Something went wrong.");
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
    setPaymentIntent(intent.paymentIntent ? intent.paymentIntent : null);
    console.log(intent);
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
    <div className="">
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
