import { useState } from "react";
import Container from "../../components/Container";

import Header from "../Overview/Header";

import AddWorkOrder from "./AddAccRequest";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./WorkOrderDetails";
import First from "./First";
import Second from "./Second";
import Third from "./Third";

const MakePayment = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);
  const [currPage, setCurrPage] = useState(1);
  const [message, setMessage] = useState("");

  const getCurrPage = () => {
    switch (currPage) {
      case 1:
        return <First setMessage={setMessage} setCurrPage={setCurrPage} />;
      case 2:
        return <Second currPage={currPage} setCurrPage={setCurrPage} />;
      case 3:
        return <Third message={message} />;
      default:
        <First setMessage={setMessage} />;
    }
  };
  return (
    <div>
      <Header
        title={"Payment"}
        desc={"Here you can track your activity happening on your account"}
        rightComponent={() => (
          <></>
          /*  <ButtonSmallOutlinePadSmall
            name="Make a request +"
            action={() => {
              setIsOpen(true);
            }}
          /> */
        )}
      ></Header>
      <AddWorkOrder isOpen={isOpen} setIsOpen={setIsOpen} />
      <AddComment isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <AddWorkAttach isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <WorkOrderDetails isOpen={isOpen4} setIsOpen={setIsOpen4} />
      <div className="my-14">
        <Container>
          <div className="flex justify-center">{getCurrPage()}</div>
        </Container>
      </div>
    </div>
  );
};
export default MakePayment;
