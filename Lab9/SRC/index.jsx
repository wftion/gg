import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import AppComponent from "./AppComponent";
import store from "./store";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <AppComponent />
  </Provider>
);
