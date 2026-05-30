import { isEmail, isNotEmpty } from "../util/validation";
import { useActionState, use } from "react";
import Modal from "./UI/Modal";
import UserProgressContext from "../store/UserProgressContext.jsx";
import CartContext from "../store/CartContext.jsx";
import { currencyFormater } from "../util/formatter.js";
import Input from "./UI/Input.jsx";
import Button from "./UI/Button.jsx";
import useHttp from "../hooks/useHttp.js";
import Error from "./UI/Error.jsx";
const requestConfig = {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
};
function handleCheckout(prevState, formData) {
  const fullName = formData.get("fullName");
  const email = formData.get("email");
  const street = formData.get("street");
  const postalCode = formData.get("postalCode");
  const city = formData.get("city");
  const errors = [];
  if (!isEmail(email)) {
    errors.push("Please enter a valid email address.");
  }
  if (!isNotEmpty(fullName)) {
    errors.push("Please enter your full name.");
  }
  if (!isNotEmpty(street)) {
    errors.push("Please enter your street.");
  }
  if (!isNotEmpty(postalCode)) {
    errors.push("Please enter your postal code.");
  }
  if (!isNotEmpty(city)) {
    errors.push("Please enter your city.");
  }
  if (errors.length > 0) {
    return {
      errors,
      enteredValues: {
        fullName,
        email,
        street,
        postalCode,
        city,
      },
    };
  }
  return {
    errors: null,
  };
}

export default function Checkout() {
  const [formState, formAction] = useActionState(handleCheckout, {
    errors: null,
  });
  const { userProgress, hideCheckout } = use(UserProgressContext);
  const { items, clearCart } = use(CartContext);
  const totalAmount = items.reduce(
    (totalPrice, item) => totalPrice + item.price * item.quantity,
    0,
  );
  const {
    data,
    error,
    isLoading: isSending,
    sendRequest,
    clearData,
  } = useHttp("http://localhost:3000/orders", requestConfig);

  async function handleSubmit(event) {
    try {
      event.preventDefault();
      const fd = new FormData(event.target);
      const data = Object.fromEntries(fd.entries());
      sendRequest(
        JSON.stringify({
          order: {
            customer: data,
            items,
          },
        }),
      );
    } catch (error) {
      console.log(error);
    }
  }
  function handleClose() {
    hideCheckout();
  }
  function handleFinish() {
    hideCheckout();
    clearCart();
    clearData();
  }
  let actions = (
    <>
      <Button type="button" textOnly onClick={handleClose}>
        Close
      </Button>
      <Button>Submit Order</Button>
    </>
  );
  if (isSending) {
    actions = <span>Sending order data ...</span>;
  }
  if (data && !error) {
    return (
      <Modal open={userProgress === "Checkout"} onClose={handleFinish}>
        <h2>Success!</h2>
        <p>Your order was submitted successfully.</p>
        <p>
          We will get back to you with more details viaemail within the next few
          minutes.
        </p>
        <p className="modal-actions">
          <Button onClick={handleFinish}>Okay</Button>
        </p>
      </Modal>
    );
  }
  return (
    <Modal open={userProgress === "Checkout"} onClose={handleClose}>
      <form onSubmit={handleSubmit}>
        <h2>Checkout</h2>
        <p>Total Amount: {currencyFormater.format(totalAmount)}</p>
        <Input
          label="Full Name"
          id="name"
          defaultValue={formState.enteredValues?.fullName}
        />
        <Input
          label="Email"
          id="email"
          defaultValue={formState.enteredValues?.email}
        />
        <Input
          label="Street"
          id="street"
          defaultValue={formState.enteredValues?.street}
        />

        <div className="control-row">
          <Input
            label="Postal Code"
            id="postal-code"
            type="number"
            defaultValue={formState.enteredValues?.postalCode}
          />
          <Input
            label="City"
            id="city"
            defaultValue={formState.enteredValues?.city}
          />
        </div>
        {/* {formState.errors && (
          <div className="error">
            {formState.errors.map((error) => (
              <p key={error}>{error}</p>
            ))}
          </div>
        )} */}
        {error && <Error title="Failed to submit order" message={error} />}
        <p className="modal-actions">{actions}</p>
      </form>
    </Modal>
  );
}
