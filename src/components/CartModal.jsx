import { use, useEffect, useState } from "react";
import Modal from "./UI/Modal.jsx";
import CartContext from "../store/CartContext.jsx";
import UserProgressContext from "../store/UserProgressContext.jsx";
import { currencyFormater } from "../util/formatter.js";
import Button from "./UI/Button.jsx";
import CartItem from "./CartItem.jsx";
export default function CartModal() {
  const { items, addItem, removeItem } = use(CartContext);
  const { hideCart, showCheckout, userProgress } = use(UserProgressContext);
  const cartTotal = items.reduce(
    (totalPrice, item) => totalPrice + item.quantity * item.price,
    0,
  );
  return (
    <Modal open={userProgress === "Cart"} >
      <div className="cart">
        <h2>Your Cart</h2>
        <ul>
          {items &&
            items.map((item) => {
              if (item.quantity > 0) {
                return (
                  <CartItem
                    key={item.id}
                    name={item.name}
                    quantity={item.quantity}
                    price={item.price}
                    onIncrease={() => addItem(item)}
                    onDecrease={() => removeItem(item.id)}
                  />
                );
              }
            })}
        </ul>
        <p className="cart-total">{currencyFormater.format(cartTotal)}</p>
        <p className="modal-actions">
          <Button textOnly onClick={hideCart}>
            Close
          </Button>
          {items.length > 0 && (
            <button className="button" onClick={showCheckout}>
              Go to Checkout
            </button>
          )}
        </p>
      </div>
    </Modal>
  );
}
