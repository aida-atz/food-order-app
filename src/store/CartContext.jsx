import { createContext, useEffect, useReducer, useState } from "react";
const CartContext = createContext();
export function CartContextProvider({ children }) {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState(null);
  const [orders, setOrders] = useState([]);
  function cartReducer(state, action) {
    if (action.type === "ADD_ITEM") {
      const exestingCartItemIndex = state.items.findIndex(
        (item) => item.id === action.item.id,
      );

      const updatedItems = [...state.items];

      if (exestingCartItemIndex > -1) {
        const updatedItem = {
          ...state.items[exestingCartItemIndex],
          quantity: state.items[exestingCartItemIndex].quantity + 1,
        };

        updatedItems[exestingCartItemIndex] = updatedItem;
      } else {
        updatedItems.push({ ...action.item, quantity: 1 });
      }
      return { ...state, items: updatedItems };
    }
    if (action.type === "REMOVE_ITEM") {
      const exestingCartItemIndex = state.items.findIndex(
        (item) => item.id === action.id,
      );
      const existingCartItem = state.items[exestingCartItemIndex];
      const updatedItems = [...state.items];
      if (updatedItems[exestingCartItemIndex].quantity === 1) {
        updatedItems.splice(exestingCartItemIndex, 1);
      } else {
        const updatedItem = {
          ...existingCartItem,
          quantity: existingCartItem.quantity - 1,
        };
        updatedItems[exestingCartItemIndex] = updatedItem;
      }
      return { ...state, items: updatedItems };
    }
    if (action.type === "CLEAR_CART") {
      return { ...state, items: [] };
    }
    return state;
  }
  const [cart, dispatchCartAction] = useReducer(cartReducer, { items: [] });

  function addItem(item) {
    dispatchCartAction({ type: "ADD_ITEM", item });
  }
  function removeItem(id) {
    dispatchCartAction({ type: "REMOVE_ITEM", id });
  }
  function clearCart() {
    dispatchCartAction({ type: "CLEAR_CART" });
  }
  const cartContext = {
    items: cart.items,
    addItem,
    removeItem,
    clearCart,
  };

  return <CartContext value={cartContext}>{children}</CartContext>;
}
export default CartContext;
