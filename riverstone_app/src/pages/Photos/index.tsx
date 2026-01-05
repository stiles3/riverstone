import { useState } from "react";
import Container from "../components/Container";

import Header from "../pages/Overview/Header";
import AddWorkOrder from "./AddWorkOrder";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./WorkOrderDetails";
import Gallery from "./Gallery";

const Photos = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  return (
    <div>
      <Header
        title={"Document Library"}
        desc={
          "Lorem ipsum dolor sit amet consectetur. Auctor enim amet platea vel orci fermentum ac feugiat quam. Fermentum malesuada rutrum."
        }
        rightComponent={() => (
          <></>
          /* <ButtonSmallOutlinePadSmall
            name="Export to Excel"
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
      <div className="my-4">
        <Container>
          <Gallery />
        </Container>
      </div>
    </div>
  );
};
export default Photos;
