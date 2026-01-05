import { Routes, Route } from "react-router-dom";
import React from "react";
import Layout from "@/";

import PageLoader from "../utils/PageLoader";

const AuthRouter = React.lazy(() => import("./auth"));
const MainAppRouter = React.lazy(() => import("./main"));

const MainRoute = () => {
  return false ? (
    <PageLoader />
  ) : (
    <Layout>
      <Routes>
        <Route path="/auth/*" element={<AuthRouter isLoading={false} />} />
        <Route path="/*" element={<MainAppRouter loading={false} />} />
      </Routes>
    </Layout>
  );
};

export default MainRoute;
