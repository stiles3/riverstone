import { Dispatch, useState } from "react";
import Container from "../../components/Container";
import TableWithPagination from "../../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import VendorInfo from "./VendorInfo";
import Filter from "../../components/TableWithPagination/Filter";

const Vendors = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const vendors = useSelector((state: any) => state.event.vendors);
  const loading = useSelector((state: any) => state.event.loading);

  const [isOpen4, setIsOpen4] = useState(false);

  const headers = [
    { key: "name", value: "Name" },
    { key: "address", value: "Address" },
    { key: "email", value: "Email" },
    { key: "phone", value: "Phone" },
  ];

  return (
    <div>
      <Header
        title={"Marketplace"}
        desc={
          <div>
            <div className="mb-2 text-sm">
              Connecting you to service providers and artisans in your
              community..
            </div>
            <div className="italic text-xs mb-2">
              (Disclaimer of liability: The material and information contained
              on this marketplace page is for general information purposes only.
              The Board of Riverstone 2 Owners Association makes no
              representations or warranties of any kind, express or implied
              about the information, products or services contained on the page
              for any purpose.)
            </div>
            <div className="font-medium text-xs">
              {" "}
              (Report any suspicious activity to{" "}
              <a href="mailto=board@riverstone2.condos">
                board@riverstone2.condos
              </a>{" "}
              .)
            </div>
          </div>
        }
        /* {
          "Connecting you to service providers and artisans in your community..\n(Disclaimer: providers pay to be listed, and we're not responsible if they don't do a good job or if anything goes wrong. Remember to choose carefully and tell us if anything seems fishy by emailing board@riverstone2.condos.)"
        } */
        rightComponent={() => <></>}
      ></Header>
      <VendorInfo isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <Filter filter={"vendor"} />
          <div className="grid grid-cols-1 gap-7">
            <TableWithPagination
              data={vendors ? vendors.results : []}
              itemsPerPage={20}
              headers={headers}
              loading={loading}
              title={"Transactions"}
              show={false}
              prev={vendors && vendors.previous}
              next={vendors && vendors.next}
              nextAction={() => {
                dispatch(Actions.loadVendors("", "", vendors && vendors.next));
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadVendors("", "", vendors && vendors.previous)
                );
              }}
              action={(item: any) => {
                return (
                  <div className="flex text-sm gap-5">
                    <div
                      className="flex gap-3  items-center cursor-pointer"
                      onClick={() => {
                        dispatch(Actions.selectVendor(item));
                        setIsOpen4(true);
                      }}
                    >
                      <span className="hover:text-sky-900">View </span>
                    </div>
                  </div>
                );
              }}
            />
          </div>
        </Container>
      </div>
    </div>
  );
};
export default Vendors;
