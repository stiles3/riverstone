import { Dispatch, useState } from "react";
import Container from "../components/Container";

import Header from "../Overview/Header";
import AddFile from "./AddFile";
import AddFolder from "./AddFolder";
import EditFIle from "./EditFIle";
import DocDetails from "./DocDetails";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../store/actions";
import ButtonSmallOutlinePadSmall from "../components/Buttons/ButtonSmallOutlinePadSmall";

const Docs = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const loading = useSelector((state: any) => state.doc.loading);
  const folders = useSelector((state: any) => state.doc.folders);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  return (
    <div>
      <Header
        title={"Documents Overview"}
        desc={
          "Access important community documents such as CC&Rs, bylaws, and meeting minutes for transparency and reference."
        }
        rightComponent={() => (
          <div className="flex flex-col gap-2">
            {" "}
            <ButtonSmallOutlinePadSmall
              name="Add Folder +"
              action={() => {
                setIsOpen2(true);
              }}
            />
            <ButtonSmallOutlinePadSmall
              name="Add File +"
              action={() => {
                setIsOpen(true);
              }}
            />
          </div>
        )}
      ></Header>
      <AddFile isOpen={isOpen} setIsOpen={setIsOpen} />
      <AddFolder isOpen={isOpen2} setIsOpen={setIsOpen2} />
      <EditFIle isOpen={isOpen3} setIsOpen={setIsOpen3} />
      <DocDetails
        isOpen={isOpen4}
        setIsOpen={setIsOpen4}
        setIsOpen2={setIsOpen3}
      />
      <div className="my-4">
        <Container>
          {loading ? (
            <div className="w-full flex justify-center items-center">
              <img width={300} src="/loader.gif" />
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-6">
              {folders.map((folder: any, idx: any) => {
                return (
                  <div
                    className="bg-[#ECF0FF] rounded-lg flex flex-col justify-between h-48 p-6 shadow cursor"
                    onClick={() => {
                      setIsOpen4(true);
                      dispatch(Actions.loadFiles(folder));
                    }}
                    key={idx}
                  >
                    <div>
                      <img src="/folder.svg" alt="folder" />
                    </div>
                    <div>
                      <span className="font-Inter">{folder.title}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{folder.file_count} files</span>
                      <div className="bg-[#6382F0] rounded-2xl px-2 w-fit text-white">
                        {folder.total_size} mb
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Container>
      </div>
    </div>
  );
};
export default Docs;
