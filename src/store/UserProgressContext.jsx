import { createContext, useState } from "react";
const UserProgressContext = createContext();
export function UserProgressContextProvider({ children }) {
  const [userProgress, setUserProgress] = useState("");
  function showCart() {
    setUserProgress("Cart");
  }
  function hideCart() {
    setUserProgress("");
  }
  function showCheckout() {
    setUserProgress("Checkout");
    console.log(userProgress);
  }
  function hideCheckout() {
    setUserProgress("");
  }
  const context = {
    userProgress,
    showCart,
    hideCart,
    showCheckout,
    hideCheckout,
  };

  return <UserProgressContext value={context}>{children}</UserProgressContext>;
}
export default UserProgressContext;
