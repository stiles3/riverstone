import * as Actions from "./store/actions";
import { useEffect } from "react";

import MainRoute from "./routes";
import { useAppDispatch } from "./hooks/redux-hooks";

function App() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(Actions.loadUser());
  }, []);

  return <MainRoute />;
}

export default App;
