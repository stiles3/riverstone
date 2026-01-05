import { Dispatch, useEffect, useState } from "react";
import { useSelector } from "react-redux";

import { useDispatch } from "react-redux";
import * as Actions from "../store/actions";
import { formatCurrency } from "../utils/Helpers";
import { Button } from "../components/Buttons";

const PayPalButton = ({
  amount,
  setCurrPage,
  setMessage,
  select,
  culBill,
  culPrice,
  loading,
}: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const intent = useSelector((state: any) => state.bill.intent);
  const [isPayPalRendered, setIsPayPalRendered] = useState(false);
  const resource = useSelector((state: any) => state.auth.resource);

  useEffect(() => {
    // @ts-ignore
    if (window.paypal && !isPayPalRendered && intent) {
      // @ts-ignore
      window.paypal
        .Buttons({
          style: {
            layout: "vertical", // Change from horizontal to vertical
            color: "blue", // Make the button blue
            shape: "rect", // Rectangular shape
            label: "pay", // Simple 'Pay' label
            size: "responsive", // Make the button responsive based on the container size
            tagline: false, // Hide the tagline
          },

          createOrder: (_data: any, actions: any) => {
            console.log(intent?.system_reference);
            return actions.order.create({
              purchase_units: [
                {
                  custom_id: intent?.system_reference,
                  reference_id: intent?.system_reference,
                  amount: {
                    value: amount, // Dynamically set price
                  },
                },
              ],
            });
          },
          onApprove: (_data: any, actions: any) => {
            return actions.order.capture().then((details: any) => {
              setCurrPage(3);
              setMessage(
                "Transaction completed by " + details.payer.name.given_name
              );
              alert(
                "Transaction completed by " + details.payer.name.given_name
              );
              // Handle successful transaction here (e.g., update database, redirect, etc.)
            });
          },
        })
        .render("#paypal-button-container")
        .then(() => setIsPayPalRendered(true)); // Set flag to true after rendering
    }
  }, [amount, intent, isPayPalRendered, setCurrPage, setMessage]); // Include all dependencies

  return (
    <div className="w-full mt-4 ">
      {!intent && (
        <div className="w-full mt-4 flex justify-end">
          <Button
            className="w-2/5"
            disabled={loading}
            loading={loading}
            onClick={() => {
              dispatch(
                Actions.cummulateBill(
                  resource.company,
                  {
                    resource_id: resource.id,
                    resource_group_ids: culBill,
                  },
                  (data: any) => {
                    dispatch(
                      Actions.intentBill(
                        {
                          cumulative_id: data.id,
                          vendor: select,
                          target: "cbp",
                        },
                        () => {
                          //  setIsOpen2(true);
                          //  stripeHandler();
                        },
                        () => {}
                      )
                    );
                  },
                  () => {}
                )
              );
              //  setCurrPage(currPage + 1);
            }}
          >
            {`Pay ${formatCurrency(culPrice)}`}{" "}
          </Button>
        </div>
      )}

      <div
        className="px-6 py-4 rounded w-full text-base text-white"
        id="paypal-button-container"
      ></div>
    </div>
  );
};

export default PayPalButton;
