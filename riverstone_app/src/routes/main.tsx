import { Navigate, Route, Routes } from "react-router-dom";

import Dashboard from "./dashboard";
import * as Actions from "@/store/actions";
import MainLayout from "@/layout/main";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";

const Main = ({ loading }: { loading: boolean }) => {
  const dispatch = useAppDispatch();
  const controller = useAppSelector((state) => state.auth.controller);
  const resource = useAppSelector((state) => state.auth.resource);
  const isAuth = useAppSelector((state) => state.auth.isAuth);
  useEffect(() => {
    if (isAuth) {
      dispatch(Actions.loadUserResource());
      dispatch(Actions.loadUserProfile());
      dispatch(Actions.loadEventTypes());
      dispatch(Actions.loadWalletHistory());
      dispatch(Actions.loadCategories());
    }
  }, [isAuth]);
  useEffect(() => {
    if (resource) {
      dispatch(Actions.loadNotifications(resource.id));
      dispatch(Actions.loadWorkStatus(resource.company));
      dispatch(Actions.loadWorkType(resource.company));
      dispatch(Actions.loadPropertyHistory(resource.id));
      dispatch(Actions.loadVendors(resource.company));
      dispatch(
        Actions.loadWorkOrders(
          resource.company,
          `?order_type_id=fb364b27-e471-4426-a6b2-f557a50e425e&resource=${resource.id}`
        )
      );
      dispatch(
        Actions.loadBoardWorkOrders(
          resource.company,
          `?order_type_id=fb364b27-e471-4426-a6b2-f557a50e425e`
        )
      );
      dispatch(
        Actions.loadAccOrders(
          resource.company,
          `?order_type_id=1c133804-3264-43b2-a2c3-02a05c87c205&resource=${resource.id}`
        )
      );
      dispatch(
        Actions.loadBoardAccOrders(
          resource.company,
          `?order_type_id=1c133804-3264-43b2-a2c3-02a05c87c205`
        )
      );
      dispatch(Actions.getController(resource.company, resource.category.id));
      dispatch(Actions.loadViolation(resource.id));
      dispatch(Actions.loadEvents(resource.id));
      dispatch(Actions.loadFolder(resource.company));
      dispatch(Actions.loadDirectory(resource.category.id));
      dispatch(
        Actions.loadBillables(
          resource.company,
          resource.category.id,
          `?resource_id=${resource.id}`
        )
      );
    }
  }, [resource]);
  useEffect(() => {
    if (controller) {
      dispatch(Actions.loadActionItems(controller.id));
      dispatch(
        Actions.loadInvoices(resource.id, `?controller_id=${controller.id}`)
      );
      dispatch(Actions.loadBoardViolation(resource.id, controller.id));
      dispatch(
        Actions.loadBills(
          resource.company,
          resource.category.id,
          `?resource_controller_id=${controller.id}&controller_purpose=a`
        )
      );
    }
  }, [controller]);
  return (
    <MainLayout isLoading={loading}>
      <Routes>
        <Route path="/*" element={<Dashboard loading={false} />} />

        <Route path="*" element={<Navigate to="/overview" replace />} />
      </Routes>
    </MainLayout>
  );
};

export default Main;
