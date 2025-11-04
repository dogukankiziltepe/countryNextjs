import { store } from "../store/store";
import { Provider } from "react-redux";
import "@/styles/globals.css";
import { PersistGate } from "redux-persist/integration/react";
import { persistor } from "../store/store";

export default function App({ Component, pageProps }) {

  return <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
    <Component {...pageProps} />
    </PersistGate>
  </Provider>;
}
