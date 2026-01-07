import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import './index.css'

import { BrowserRouter } from "react-router-dom"; // ✅ Router
import { CartProvider } from "./context/CartContext"; // ✅ Cart context

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
);
