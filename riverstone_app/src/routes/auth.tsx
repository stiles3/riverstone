import { Route, Routes, useLocation } from "react-router-dom";

import QuickPayment from "@/pages/QuickPayment";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import RefundPolicy from "@/pages/RefundPolicy";
import AuthLayout from "@/layout/auth";
import Login from "@/pages/Auth/Login";
import Register from "@/pages/Auth/Register";
import ForgotPassword from "@/pages/Auth/ForgotPassword";
import ResetPassword from "@/pages/Auth/ResetPassword";
import AuthPass from "@/pages/Auth/AuthPass";

const Auth = ({ isLoading }: { isLoading: boolean }) => {
  const location = useLocation();
  return (
    <AuthLayout
      isLoading={isLoading}
      onboard={location.pathname.includes("onboard")}
    >
      <Routes>
        <Route path="signin" element={<Login />} />
        <Route path="signup" element={<Register />} />
        <Route path="forgot" element={<ForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route path="quick_payment" element={<QuickPayment />} />
        <Route path="authpass" element={<AuthPass />} />
        <Route path="refund_policy" element={<RefundPolicy />} />
        <Route path="policy" element={<PrivacyPolicy />} />
      </Routes>
    </AuthLayout>
  );
};

export default Auth;
