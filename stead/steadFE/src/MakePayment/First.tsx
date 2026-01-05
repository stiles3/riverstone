import { Dispatch, useState } from "react";
import BasicCheckBoxSolid2 from "../components/Inputs/BasicCheckBoxSolid2";
import ButtonSmallSolid from "../components/Buttons/ButtonSmallSolid";
import eye from "../assets/eye.svg";
import TableWithPagination from "../components/TableWithPagination";
import { useDispatch, useSelector } from "react-redux";
import WorkOrderDetails from "./WorkOrderDetails";
import * as Actions from "../store/actions";
import { formatCurrency } from "../utils/Helpers";
import { loadStripe } from "@stripe/stripe-js";
import { closePaymentModal, useFlutterwave } from "flutterwave-react-v3";

const First = ({ currPage, setCurrPage }: any) => {
  const user = useSelector((state: any) => state.auth.user);
  const dispatch: Dispatch<any> = useDispatch();
  const intent = useSelector((state: any) => state.bill.intent);
  const resource = useSelector((state: any) => state.auth.resource);
  const [select, setSelect] = useState("strp");
  const [isOpen, setIsOpen] = useState(false);
  const billables = useSelector((state: any) => state.bill.billables);
  const loading = useSelector((state: any) => state.bill.loading);
  const [culBill, setCulBill] = useState<any>([]);
  const [culPrice, setCulPrice] = useState(0);

  const headers = [
    { key: "comment", value: "Narration" },
    { key: "amount", value: "Amount" },
    { key: "group.created", value: "Issue Date" },
    { key: "group.status", value: "Status" },
  ];
  const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

  const appearance = {
    theme: "stripe",
  };
  const options = {
    clientSecret: intent && intent.payment_reference,
    appearance,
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
    <div className=" w-full px-10">
      <h3 className="text-[#2C404B] font-semibold">Payment Information</h3>

      <div className="border-[#DADCE0] border-[1px]  rounded-[13px] px-10 py-8 mt-10 ">
        <h3 className="text-[#2C404B] font-semibold">Billables</h3>

        <div className="grid grid-cols-1 gap-7">
          <TableWithPagination
            data={billables}
            itemsPerPage={20}
            headers={headers}
            show={false}
            title={"Transactions"}
            loading={loading}
            action={(item: any) => {
              return (
                <div className="flex text-sm gap-5">
                  <div
                    className="flex gap-3  items-center cursor-pointer"
                    onClick={() => {
                      dispatch(Actions.selectBillable(item));
                      setIsOpen(true);
                    }}
                  >
                    <img src={eye} />
                    <span>View </span>
                  </div>
                  <div className="flex gap-3  items-center cursor-pointer">
                    <input
                      name={item.group_id}
                      type="checkbox"
                      value={culBill.includes(item.group_id)}
                      onChange={() => {
                        if (!culBill.includes(item.group_id)) {
                          setCulBill([...culBill, item.group_id]);
                          setCulPrice(culPrice + item.amount);
                        } else {
                          const newArray = [];

                          for (let i = 0; i < culBill.length; i++) {
                            if (culBill[i] !== item.group_id) {
                              newArray.push(culBill[i]);
                            }
                          }

                          setCulBill(newArray);
                          setCulPrice(culPrice - item.amount);
                        }
                      }}
                    />
                  </div>
                </div>
              );
            }}
          />
        </div>
      </div>
      <WorkOrderDetails isOpen={isOpen} setIsOpen={setIsOpen} />
      {intent && intent.payment_reference ? null : (
        <div className="border-[#DADCE0] border-[1px] flex flex-col rounded-[13px] px-10 py-8 mt-10 ">
          <h3 className="text-[#2C404B] font-semibold">Payment method</h3>
          <div className="flex justify-between w-full mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 w-full">
              <BasicCheckBoxSolid2
                value={select === "strp"}
                label="Pay with Stripe"
                desc=""
                img="/credit-card.png"
                onChange={() => {
                  setSelect("strp");
                }}
              />
            </div>
          </div>
          <div className="mt-10 flex items-center">
            <img src="/safety-lock.svg" />
            <span className="text-xs text-[#828282] ml-2">
              We protect your payment information using encryption to provide
              bank-level security.
            </span>
          </div>
        </div>
      )}

      {/*  {intent && intent.payment_reference ? (
        <div className="border-[#DADCE0] border-[1px] flex flex-col rounded-[13px] px-10 py-8 mt-10 ">
          <div className="grid grid-cols-2 gap-3 w-full">
            {/* @ts-ignore 
            <Elements options={options} stripe={stripePromise}>
              <StripeComponent currPage={currPage} setCurrPage={setCurrPage} />
            </Elements>
          </div>
        </div>
      ) : ( */}
      <div className="w-full mt-4 flex justify-end">
        <ButtonSmallSolid
          name={`Pay ${formatCurrency(culPrice)}`}
          className="w-2/5"
          action={() => {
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
                      },
                      () => {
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
        />
      </div>
      {/*  )} */}
    </div>
  );
};
export default First;
