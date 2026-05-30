import logoImg from "../assets/logo.jpg";
import Button from "./UI/Button.jsx";
import { use } from "react";
import CartContext from "../store/CartContext.jsx";
import UserProgressContext from "../store/UserProgressContext.jsx";
export default function Header() {
  const { items } = use(CartContext);
  const { showCart } = use(UserProgressContext);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header id="main-header">
      <div id="title">
        <img src={logoImg} alt="A Restaurant" />
        <h1>ReactFood</h1>
      </div>
      <nav>
        <Button textOnly onClick={showCart}>
          Cart ({totalItems})
        </Button>
      </nav>
    </header>
  );
}
