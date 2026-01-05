import { Dispatch, useState } from "react";
import Container from "../components/Container";
import TableWithPagination from "../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import NewProperty from "./NewProperty";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./WorkOrderDetails";
import PopupMenu from "./PopupMenu";
import * as Actions from "../store/actions";
import ViewOwners from "./ViewOwners";
import ButtonSmallOutlinePadSmall from "../components/Buttons/ButtonSmallOutlinePadSmall";
import AddOwner from "./AddOwner";

const Resource = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const resources = useSelector((state: any) => state.resource.resources);
  const loading = useSelector((state: any) => state.app.loading);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);
  const [isOpen5, setIsOpen5] = useState(false);
  const [props, setProps] = useState([]);

  const headers = [
    { key: "name", value: "Name" },
    { key: "unit_no", value: "Unit No." },
    { key: "address", value: "Address" },
  ];

  return (
    <div>
      <Header
        title={"Properties"}
        desc={""}
        rightComponent={() => (
          <ButtonSmallOutlinePadSmall
            name="Add Property +"
            action={() => {
              setIsOpen(true);
            }}
          />
        )}
      ></Header>
      <ViewOwners isOpen={isOpen5} setIsOpen={setIsOpen5} props={props} />
      <AddOwner isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <NewProperty isOpen={isOpen} setIsOpen={setIsOpen} />

      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <WorkOrderDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Container>
          <div className="grid grid-cols-1 gap-7 relative">
            <TableWithPagination
              show={false}
              data={resources ? resources.results : []}
              itemsPerPage={20}
              headers={headers}
              title={"Transactions"}
              loading={loading}
              prev={resources && resources.previous}
              next={resources && resources.next}
              nextAction={() => {
                dispatch(
                  Actions.loadResources("", "", resources && resources.next)
                );
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadResources("", "", resources && resources.previous)
                );
              }}
              action={(item: any) => {
                return (
                  <PopupMenu
                    item={item}
                    setProps={setProps}
                    setIsOpen5={setIsOpen5}
                    setIsOpen2={setIsOpen2}
                  />
                );
              }}
            />
          </div>
        </Container>
      </div>
    </div>
  );
};
export default Resource;
