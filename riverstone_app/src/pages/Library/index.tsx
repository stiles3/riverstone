import { useState } from "react";
import Container from "../../components/Container";
import Header from "../Overview/Header";

import AddWorkOrder from "./AddWorkOrder";
import AddComment from "./AddComment";
import AddWorkAttach from "./AddWorkAttach";
import WorkOrderDetails from "./WorkOrderDetails";

const Library = () => {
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
      <div className="my-28">
        <Container>
          <div className="grid grid-cols-4 gap-7">
            <div className="bg-[#D7E9F3] rounded-xl p-5">
              <img src="folder.svg" />
              <div className="mt-10">
                <span className="text-base font-medium text-[#2C404B]">
                  Board financials
                </span>
              </div>
              <div className="mt-10">
                <span className="text-xs text-[#2C404B]">25 files</span>
              </div>
            </div>
            <div className="bg-[#D7E9F3] rounded-xl p-5">
              <img src="folder.svg" />
              <div className="mt-10">
                <span className="text-base font-medium text-[#2C404B]">
                  Audit reports
                </span>
              </div>
              <div className="mt-10">
                <span className="text-xs text-[#2C404B]">25 files</span>
              </div>
            </div>
            <div className="bg-[#D7E9F3] rounded-xl p-5">
              <img src="folder.svg" />
              <div className="mt-10">
                <span className="text-base font-medium text-[#2C404B]">
                  Board financials reports
                </span>
              </div>
              <div className="mt-10">
                <span className="text-xs text-[#2C404B]">25 files</span>
              </div>
            </div>
            <div className="bg-[#D7E9F3] rounded-xl p-5">
              <img src="folder.svg" />
              <div className="mt-10">
                <span className="text-base font-medium text-[#2C404B]">
                  Homeowners financials reports
                </span>
              </div>
              <div className="mt-10">
                <span className="text-xs text-[#2C404B]">25 files</span>
              </div>
            </div>
            <div className="bg-[#D7E9F3] rounded-xl p-5">
              <img src="folder.svg" />
              <div className="mt-10">
                <span className="text-base font-medium text-[#2C404B]">
                  Homeowners forms
                </span>
              </div>
              <div className="mt-10">
                <span className="text-xs text-[#2C404B]">25 files</span>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};
export default Library;
