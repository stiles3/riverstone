import { Dispatch, useState } from "react";
import Container from "../../components/Container";
import TableWithPagination from "../../components/TableWithPagination";

import Header from "../Overview/Header";

import { useDispatch, useSelector } from "react-redux";
import AddWorkOrder from "./AddWorkOrder";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./WorkOrderDetails";
import PopupMenu from "./PopupMenu";
import * as Actions from "../../store/actions";
import ViewProperty from "./ViewProperty";
import Filter from "../../components/TableWithPagination/Filter";

const Directory = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const resources = useSelector((state: any) => state.app.resources);
  const loading = useSelector((state: any) => state.app.loading);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);
  const [isOpen5, setIsOpen5] = useState(false);
  const [props, setProps] = useState([]);

  const headers = [
    { key: "first_name", value: "First Name" },
    { key: "last_name", value: "Last Name" },
    { key: "unit_no", value: "Unit No." },
    { key: "phone", value: "Phone" },
    { key: "email", value: "Email" },
  ];
  console.log(loading);
  return (
    <div>
      <Header
        title={"Directory"}
        desc={
          "Connect with your neighbors and fellow homeowners using the community directory, facilitating communication and engagement."
        }
        rightComponent={() => <></>}
      ></Header>
      <ViewProperty isOpen={isOpen5} setIsOpen={setIsOpen5} props={props} />
      <AddWorkOrder isOpen={isOpen} setIsOpen={setIsOpen} />
      <AddComment isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <WorkOrderDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="mt-28">
        <Filter filter="directory" />
        <Container>
          <div className="grid grid-cols-1 gap-7 relative">
            <TableWithPagination
              show={false}
              data={resources ? resources.results : []}
              itemsPerPage={10}
              headers={headers}
              title={"Transactions"}
              loading={loading}
              prev={resources && resources.previous}
              next={resources && resources.next}
              nextAction={() => {
                dispatch(
                  Actions.loadDirectory("", "", resources && resources.next)
                );
              }}
              prevAction={() => {
                dispatch(
                  Actions.loadDirectory("", "", resources && resources.previous)
                );
              }}
              action={(item: any) => {
                return (
                  <PopupMenu
                    item={item}
                    setProps={setProps}
                    setIsOpen5={setIsOpen5}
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
export default Directory;
