import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Events from "./Events";
import Login from "./Auth/Login";
import Overview from "./Overview";
import Register from "./Auth/Register";
import AuthPass from "./Auth/AuthPass";
import QuickPayment from "./QuickPayment";
import ForgotPassword from "./Auth/ForgotPassword";
import WorkOrder from "./WorkOrder";
import * as Actions from "./store/actions";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, useEffect } from "react";
import AccRequest from "./AccRequest";
import ActionItems from "./ActionItems";
import AccountReceivables from "./AccountReceivables";
import TransactionHistory from "./TransactionHistory";
import Invoice from "./Invoice";
import Violations from "./Violations";
import AccountSettings from "./AccountSettings";
import MakePayment from "./MakePayment";
import Directory from "./Directory";
import Library from "./Library";
import Photos from "./Photos";
import BoardWorkOrder from "./BoardWorkOrder";
import BoardAccRequest from "./BoardAccRequest";
import Docs from "./Docs";
import Vendor from "./Vendor";
import BoardViolations from "./BoardViolations";
import Third from "./MakePayment/Third";
import ResetPassword from "./Auth/ResetPassword";
import Vendors from "./Vendors";
import Notification from "./Notification";
import Resource from "./Resource";
import AgingReport from "./AgingReport";
import Aging from "./Aging";
import WalletBalance from "./WalletBalance";
import WalletTrans from "./WalletTrans";
import PaymentTrans from "./PaymentTrans";

const PrivateRouteComponent = ({ children }: any) => {
  const loading = useSelector((state: any) => state.auth.loading);
  const isAuth = useSelector((state: any) => state.auth.isAuth);

  useEffect(() => {
    // Check for authentication only when loading state changes from true to false
    if (!loading && !isAuth) {
      // Redirect to the sign-in page if the user is not authenticated
      // You may adjust the redirect path as per your application's requirement
      // In this example, it redirects to '/signin'
    }
  }, [loading, isAuth]);

  if (loading) {
    return (
      <div className="w-full h-[100vh] flex justify-center items-center">
        <img width={300} src="/loader.gif" />
      </div>
    );
  }

  return loading ? (
    <div className="w-full h-[100vh] flex justify-center items-center">
      <img width={300} src="/loader.gif" />
    </div>
  ) : isAuth ? (
    children
  ) : (
    <Navigate to="/signin" />
  );
};

function App() {
  const controller = useSelector((state: any) => state.auth.controller);
  const resource = useSelector((state: any) => state.auth.resource);
  const isAuth = useSelector((state: any) => state.auth.isAuth);
  const dateRange = useSelector((state: any) => state.app.dateRange);
  const dispatch: Dispatch<any> = useDispatch();
  useEffect(() => {
    dispatch(Actions.loadUser());
  }, []);
  useEffect(() => {
    if (isAuth) {
      dispatch(Actions.loadUserResource());
      dispatch(Actions.loadUserProfile());
      dispatch(Actions.loadEventTypes());
      dispatch(Actions.loadWalletHistory());
      dispatch(Actions.loadCategories());

      dispatch(
        Actions.setRangeReport({
          start_date: dateRange.currentMonthStart,
          end_date: dateRange.today,
        })
      );

      dispatch(
        Actions.setRangeReport2({
          start_date: dateRange.currentMonthStart,
          end_date: dateRange.today,
        })
      );
    }
  }, [isAuth]);
  useEffect(() => {
    if (resource) {
      dispatch(Actions.loadResources(resource.company, resource.category.id));
      dispatch(Actions.loadNotifications(resource.id));
      dispatch(Actions.loadWorkStatus(resource.company));
      dispatch(Actions.loadWorkType(resource.company));
      dispatch(Actions.loadVendors(resource.company));
      dispatch(
        Actions.loadPaymentTrans(
          `?company_id=${resource.company}&start_date=${dateRange.currentMonthStart}&end_date=${dateRange.today}`,
          () => {},
          () => {}
        )
      );
      dispatch(
        Actions.loadWalletTrans(
          `?company_id=${resource.company}&start_date=${dateRange.currentMonthStart}&end_date=${dateRange.today}`,
          () => {},
          () => {}
        )
      );
      dispatch(
        Actions.loadAging(
          {
            start_date: dateRange.currentMonthStart,
            end_date: dateRange.today,
          },
          resource.company,
          resource.category.id
        )
      );
      dispatch(
        Actions.loadAgingReport(
          {
            start_date: dateRange.currentMonthStart,
            end_date: dateRange.today,
          },
          resource.company,
          resource.category.id
        )
      );
      dispatch(
        Actions.loadBoardWorkOrders(
          resource.company,
          `?order_type_id=fb364b27-e471-4426-a6b2-f557a50e425e`
        )
      );
      dispatch(
        Actions.loadBoardAccOrders(
          resource.company,
          `?order_type_id=1c133804-3264-43b2-a2c3-02a05c87c205`
        )
      );
      dispatch(Actions.getController(resource.company, resource.category.id));

      dispatch(Actions.loadEvents(resource.id));
      dispatch(Actions.loadFolder(resource.company));
      dispatch(Actions.loadDirectory(resource.category.id));
    }
  }, [resource]);
  useEffect(() => {
    if (controller) {
      dispatch(Actions.loadViolation(resource.id, controller.id));
      dispatch(Actions.loadActionItems(controller.id));
      dispatch(Actions.loadActionItemCats(controller.id));
      dispatch(Actions.loadBroadCast(controller.id));
      dispatch(
        Actions.loadInvoices(resource.id, `?controller_id=${controller.id}`)
      );
      dispatch(
        Actions.loadBills(
          resource.company,
          resource.category.id,
          `?resource_controller_id=${controller.id}&controller_purpose=a`
        )
      );
      dispatch(
        Actions.loadBillables(
          resource.company,
          resource.category.id,
          `?resource_id=${resource.id}`
        )
      );
    }
  }, [controller]);
  const router = createBrowserRouter(
    [
      {
        path: "/",

        element: <Login />,
      },
      {
        path: "/signup",
        element: <Register />,
      },
      {
        path: "/signin",
        element: <Login />,
      },
      {
        path: "/forgot",
        element: <ForgotPassword />,
      },
      {
        path: "/reset-password",
        element: <ResetPassword />,
      },
      {
        path: "/quick_payment",
        element: <QuickPayment />,
      },
      {
        path: "/overview",
        element: (
          <PrivateRouteComponent>
            <Overview />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/events",
        element: (
          <PrivateRouteComponent>
            <Events />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/authpass",
        element: <AuthPass />,
      },
      {
        path: "/work_order",
        element: (
          <PrivateRouteComponent>
            <WorkOrder />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/acc_request",
        element: (
          <PrivateRouteComponent>
            <AccRequest />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/action_items",
        element: (
          <PrivateRouteComponent>
            <ActionItems />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/account_receivable",
        element: (
          <PrivateRouteComponent>
            <AccountReceivables />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/wallet_balance",
        element: (
          <PrivateRouteComponent>
            <WalletBalance />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/wallet_trans",
        element: (
          <PrivateRouteComponent>
            <WalletTrans />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/payment_trans",
        element: (
          <PrivateRouteComponent>
            <PaymentTrans />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/history",
        element: (
          <PrivateRouteComponent>
            <TransactionHistory />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/invoice",
        element: (
          <PrivateRouteComponent>
            <Invoice />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/violations",
        element: (
          <PrivateRouteComponent>
            <Violations />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/settings",
        element: (
          <PrivateRouteComponent>
            <AccountSettings />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/payment",
        element: (
          <PrivateRouteComponent>
            <MakePayment />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/directory",
        element: (
          <PrivateRouteComponent>
            <Directory />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/notifications",
        element: (
          <PrivateRouteComponent>
            <Notification />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/resources",
        element: (
          <PrivateRouteComponent>
            <Resource />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/library",
        element: (
          <PrivateRouteComponent>
            <Library />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/photos",
        element: (
          <PrivateRouteComponent>
            <Photos />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/review/workorder",
        element: (
          <PrivateRouteComponent>
            <BoardWorkOrder />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/review/acc",
        element: (
          <PrivateRouteComponent>
            <BoardAccRequest />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/review/violations",
        element: (
          <PrivateRouteComponent>
            <BoardViolations />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/docs",
        element: (
          <PrivateRouteComponent>
            <Docs />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/vendor-in",
        element: (
          <PrivateRouteComponent>
            <Vendor />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/vendors",
        element: (
          <PrivateRouteComponent>
            <Vendors />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/reports",
        element: (
          <PrivateRouteComponent>
            <AgingReport />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/aging",
        element: (
          <PrivateRouteComponent>
            <Aging />
          </PrivateRouteComponent>
        ),
      },
      {
        path: "/sucess",
        element: (
          <PrivateRouteComponent>
            <Third />
          </PrivateRouteComponent>
        ),
      },
    ],
    { basename: "/rs2admin" }
  );
  return <RouterProvider router={router} />;
}

export default App;
