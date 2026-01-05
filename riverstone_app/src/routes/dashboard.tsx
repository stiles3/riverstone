import { Navigate, Route, Routes } from "react-router-dom";
import Overview from "../pages/Overview";
import Review from "./review";

const Dashhboard = ({ loading }: { loading: boolean }) => {
  return (
    <Routes>
      <Route path="overview" element={<Overview />} />
      <Route path="events" element={<Events />} />
      <Route path="work_order" element={<WorkOrder />} />
      <Route path="acc_request" element={<AccRequest />} />
      <Route path="action_items" element={<ActionItems />} />
      <Route path="account_receivable" element={<AccountReceivables />} />
      <Route path="history" element={<TransactionHistory />} />
      <Route path="invoice" element={<Invoice />} />
      <Route path="violations" element={<Violations />} />
      <Route path="settings" element={<AccountSettings />} />
      <Route path="payment" element={<MakePayment />} />

      <Route path="directory" element={<Directory />} />
      <Route path="library" element={<Library />} />
      <Route path="photos" element={<Photos />} />

      <Route path="docs" element={<Docs />} />
      <Route path="vendor" element={<Vendor />} />
      <Route path="vendors" element={<Vendors />} />
      <Route path="sucess" element={<Third />} />
      <Route path="review" element={<Review loading={loading} />} />
      <Route path="*" element={<Navigate to="/overview" replace />} />
    </Routes>
  );
};

export default Dashhboard;
