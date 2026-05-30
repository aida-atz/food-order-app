import { use } from "react";
import { currencyFormater } from "../util/formatter";
import CartContext from "../store/CartContext";
export default function CartItem({
  name,
  quantity,
  price,
  onIncrease,
  onDecrease,
}) {
  const { addItem, removeItem } = use(CartContext);
  return (
    <li className="cart-item">
      <p>{`${name}-${quantity} X ${currencyFormater.format(price)}`}</p>
      <div className="cart-item-actions">
        <button onClick={onDecrease}>-</button>
        <p>{quantity}</p>
        <button onClick={onIncrease}>+</button>
      </div>
    </li>
  );
}
