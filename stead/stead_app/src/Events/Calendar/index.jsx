import React from "react";

import CalenderApp from "./Calender";
import { useSelector } from "react-redux";

const Calender = () => {
  const sortedEvents = useSelector((state) => state.event.sortedEvents);

  return (
    <React.Fragment>
      <CalenderApp events={sortedEvents} />
    </React.Fragment>
  );
};
export default Calender;
