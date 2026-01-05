import { useAppSelector } from "@/hooks/redux-hooks";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

import PageLoader from "@/utils/PageLoader";

const ProtectedRouteProvider = ({
  children,
  isLoading,
}: {
  children: React.ReactNode;
  isLoading: boolean;
}) => {
  const {
    auth: { isAuth, user },
  } = useAppSelector((state) => state);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isAuth && !isLoading) {
      const currentURL = location.pathname;
      navigate(`/auth/login?next=${currentURL}`, { replace: true });
    }
  }, [isAuth, isLoading]);

  return <>{isLoading ? <PageLoader /> : children}</>;
};

export default ProtectedRouteProvider;
