import { Dispatch, useEffect, useState } from "react";
import BasicCheckBoxSolid2 from "../../components/Inputs/BasicCheckBoxSolid2";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import eye from "../assets/eye.svg";
import TableWithPagination from "../../components/TableWithPagination";
import WorkOrderDetails from "./WorkOrderDetails";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import { formatCurrency } from "../../utils/Helpers";
import MakePayment from "./MakePayment";
import { FaCcStripe } from "react-icons/fa";
import { FaCcPaypal } from "react-icons/fa";
import PayPalButton from "./PaypalButon";

const First = ({ setMessage, setCurrPage }: any) => {
  const dispatch: Dispatch<any> = useDispatch();
  const intent = useSelector((state: any) => state.bill.intent);
  const resource = useSelector((state: any) => state.auth.resource);
  const [select, setSelect] = useState("strp");
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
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

  useEffect(() => {
    if (billables.length > 0) {
      for (const item of billables) {
        if (!culBill.includes(item.group_id)) {
          setCulBill([...culBill, item.group_id]);
          setCulPrice(culPrice + item.amount);
        }
      }
    }
  }, [billables]);
  console.log(culBill);
  return (
    <div className=" w-full px-10">
      <h3 className="text-[#2C404B] font-semibold">Payment Information</h3>

      <div className="border-[#DADCE0] border-[1px]  rounded-[13px] px-10 py-8 mt-10 ">
        <h3 className="text-[#2C404B] font-semibold">Billables</h3>

        <div className="grid grid-cols-1 gap-7">
          <TableWithPagination
            data={billables}
            itemsPerPage={5}
            headers={headers}
            show={false}
            title={"Transactions"}
            loading={loading}
            position={"left"}
            action={(item: any) => {
              console.log(culBill.includes(item.group_id));
              return (
                <div className="flex text-sm gap-5">
                  <div
                    className="flex gap-3  items-center cursor-pointer"
                    onClick={() => {
                      if (!culBill.includes(item.group_id)) {
                        setCulBill([...culBill, item.group_id]);
                        setCulPrice(culPrice + item.amount);
                      } else {
                        console.log("her");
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
                  >
                    <div className=" w-5 h-5 rounded-full  border-[#DADCE0] border-4 border-solid">
                      {culBill.includes(item.group_id) && (
                        <div className="w-full h-full rounded-full bg-secondary" />
                      )}{" "}
                    </div>
                  </div>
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
                </div>
              );
            }}
          />
        </div>
      </div>
      <WorkOrderDetails isOpen={isOpen} setIsOpen={setIsOpen} />
      <MakePayment
        setMessage={setMessage}
        isOpen={isOpen2}
        setIsOpen={setIsOpen2}
        setCurrPage={setCurrPage}
      />
      {intent && intent.payment_reference ? null : (
        <div className="border-[#DADCE0] border-[1px] flex flex-col rounded-[13px] px-10 py-8 mt-10 ">
          <h3 className="text-[#2C404B] font-semibold">Payment method</h3>
          <div className="flex justify-between w-full mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 w-full">
              <BasicCheckBoxSolid2
                value={select === "strp"}
                label="Pay with Stripe"
                desc=""
                img={<FaCcStripe />}
                onChange={() => {
                  setSelect("strp");
                }}
              />
              <BasicCheckBoxSolid2
                value={select === "PAYPAL"}
                label="Pay with Paypal"
                desc=""
                img={<FaCcPaypal />}
                onChange={() => {
                  setSelect("PAYPAL");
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
      {select === "strp" ? (
        <div className="w-full mt-4 flex justify-end">
          <ButtonSmallSolid
            name={`Pay ${formatCurrency(culPrice)}`}
            className="w-2/5"
            disabled={loading}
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
                          target: "cbp",
                        },
                        () => {
                          setIsOpen2(true);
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
          />
        </div>
      ) : (
        <div className="w-full mt-4 flex justify-end">
          {" "}
          <PayPalButton
            amount={culPrice}
            setCurrPage={setCurrPage}
            setMessage={setMessage}
            select={select}
            culBill={culBill}
            culPrice={culPrice}
            loading={loading}
          />
        </div>
      )}

      {/*    {intent && intent.payment_reference ? (
        <div className="border-[#DADCE0] border-[1px] flex flex-col rounded-[13px] px-10 py-8 mt-10 ">
          <div className="grid grid-cols-2 gap-3 w-full">
            {/* @ts-ignore 
            <Elements options={options} stripe={stripePromise}>
              <StripeComponent currPage={currPage} setCurrPage={setCurrPage} />
            </Elements>
          </div>
        </div>
      ) : (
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
          />
        </div>
      )} */}
    </div>
  );
};
export default First;
