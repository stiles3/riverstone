import React, { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import bootstrapPlugin from "@fullcalendar/bootstrap";
import DatePicker from "react-datepicker";
import {
  Popover,
  PopoverHeader,
  PopoverBody,
  ModalHeader,
  Modal,
  ModalBody,
  FormGroup,
  Button,
} from "reactstrap";
import { eventOptions, returnDate } from "./CalenderData";
import FullModal from "../../components/Modal/FullModal";
import moment from "moment";

const EventView = (event) => {
  const [mouseEnter, setMouseEnter] = useState(false);
  const { title, extendedProps, publicId, start_time } = event.event.event._def;

  return (
    <React.Fragment>
      <div
        id={publicId}
        onMouseEnter={() => setMouseEnter(true)}
        onMouseLeave={() => setMouseEnter(false)}
      >
        {title}
      </div>{" "}
      <Popover
        className="bg-white"
        placement="bottom"
        isOpen={mouseEnter}
        target={publicId}
      >
        <PopoverHeader>{title}</PopoverHeader>
        <PopoverBody>
          <div>
            <span> {extendedProps.description} </span>
          </div>
        </PopoverBody>
      </Popover>
    </React.Fragment>
  );
};

const CalenderApp = ({ events }) => {
  const [modalState, updateModal] = useState(false);
  const [mockEvents, updateEvents] = useState(events);
  const [event, updateEvent] = useState(null);
  const [theme, settheme] = useState();
  const [edit, updateEditModal] = useState(false);
  const [dates, setDates] = useState({
    startDate: new Date(),
    startTime: new Date(),
    endTime: new Date(),
    endDate: new Date(),
  });

  useEffect(() => {
    updateEvents(events);
  }, [events]);

  const setDateForPicker = (rdate) => {
    let d = rdate.getDate();
    d < 10 && (d = "0" + d);
    let m = rdate.getMonth() + 1;
    m < 10 && (m = "0" + m);
    let y = rdate.getFullYear();
    rdate = y + "-" + m + "-" + d;

    return rdate;
  };

  const toggle = () => {
    updateModal(!modalState);
  };

  const handleEventClick = (info) => {
    const event = events.find((item) => item.id === info.event._def.publicId);
    console.log(event);
    updateEvent(event);
    settheme(event.type);
    toggle();
  };

  return (
    <React.Fragment>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, listPlugin, bootstrapPlugin]}
        events={mockEvents}
        eventClick={(info) => handleEventClick(info)}
        initialView="dayGridMonth"
        headerToolbar={{
          left: "title prev,next",
          center: null,
          right: "today dayGridMonth,timeGridWeek,timeGridDay,listWeek",
        }}
        themeSystem="default"
        height={800}
        contentHeight={780}
        eventContent={(e) => <EventView event={e} />}
        aspectRatio={3}
        editable={false}
        droppable={false}
      />
      <FullModal isOpen={modalState} onClose={toggle}>
        <div className="relative flex flex-col items-center justify-center h-full">
          <div className="flex justify-end"></div>
          {event && (
            <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[500px] xl:w-3/5 bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0 overflow-y-scroll overscroll-contain">
              <div className="flex justify-between w-full">
                <div>
                  <h2 className="text-base font-bold mb-2">Today Event</h2>
                  <span className="text-xs font-light mb-2">{event.id}</span>
                </div>
                <button
                  className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-base text-red-600 hover:text-gray-700 focus:outline-none z-50"
                  onClick={(e) => {
                    e.preventDefault();
                    console.log("ad");
                    updateModal(false);
                  }}
                >
                  close
                </button>
              </div>

              <div className="my-8 flex flex-col gap-3">
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Event</span>
                  <span className="text-[#292D32] text-sm ">{event.title}</span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Description</span>
                  <span className="text-[#292D32] text-sm ">
                    {event.description}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Start time</span>
                  <span className="text-[#292D32] text-sm ">
                    {event.start
                      ? moment(event.start).format("ddd DD ,MMM YYYY")
                      : "N/A"}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm ">
                    {" "}
                    Follow up Date
                  </span>
                  <span className="text-[#292D32] text-sm ">
                    {event.end
                      ? moment(event.end).format("ddd DD ,MMM YYYY")
                      : "N/A"}
                  </span>
                </div>
                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Type</span>
                  <span className="text-[#292D32] text-sm ">
                    {event && event.type.label}
                  </span>
                </div>

                <div className="w-2/4 flex justify-between">
                  <span className="text-[#758E9D] text-sm "> Status</span>
                  <span className="text-[#292D32] text-sm ">
                    {event.status === "1" ? "Active" : "Not Active"}
                  </span>
                </div>
              </div>
            </form>
          )}
        </div>
      </FullModal>
    </React.Fragment>
  );
};

export default CalenderApp;
