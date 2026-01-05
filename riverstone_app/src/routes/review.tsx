import { Navigate, Route, Routes } from "react-router-dom";
import BoardAccRequest from "../pages/BoardAccRequest";
import BoardWorkOrder from "../pages/BoardWorkOrder";
import BoardViolations from "../pages/BoardViolations";

const Review = ({ loading }: { loading: boolean }) => {
  return (
    <Routes>
      <Route path="acc" element={<BoardAccRequest />} />
      <Route path="workorder" element={<BoardWorkOrder />} />
      <Route path="violations" element={<BoardViolations />} />

      <Route path="*" element={<Navigate to="/acc" replace />} />
    </Routes>
  );
};

export default Review;
