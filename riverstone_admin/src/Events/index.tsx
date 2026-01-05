import Container from "../components/Container";
import Header from "../Overview/Header";

import Calender from "./Calendar";

const Events = () => {
  return (
    <div>
      <Header
        title={"Event/Calendar"}
        desc={
          "Explore upcoming community events, workshops, and gatherings on the calendar, ensuring you don't miss out on any exciting activities."
        }
        rightComponent={() => <></>}
      ></Header>

      <Container>
        <Calender />
      </Container>
    </div>
  );
};
export default Events;
