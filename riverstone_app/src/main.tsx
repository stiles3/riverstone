import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { Provider } from "react-redux";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { store } from "./store/store.ts";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <ToastContainer
      stacked
      progressClassName={"bg-primary"}
      toastStyle={{ backgroundColor: "#5B32E5" }}
    />

    <App />
  </Provider>
);
