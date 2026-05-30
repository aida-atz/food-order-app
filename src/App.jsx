import { useState } from "react";
import Header from "./components/Header";
import { CartContextProvider } from "./store/CartContext";
import { UserProgressContextProvider } from "./store/UserProgressContext";
import Meals from "./components/Meals";
import CartModal from "./components/CartModal";
import Checkout from "./components/Checkout";
export default function App() {
  return (
    <>
      <UserProgressContextProvider>
        <CartContextProvider>
          <Header />
          <Meals />
          <CartModal />
          <Checkout />
        </CartContextProvider>
      </UserProgressContextProvider>
    </>
  );
}
