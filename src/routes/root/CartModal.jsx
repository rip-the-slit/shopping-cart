import z from "zod";
import Modal from "../../shared_components/Modal";
import ProductCard, {
  productSchema,
} from "../../shared_components/ProductCard";
import checkProps from "../../checkProps";
import Button from "../../shared_components/Button";
import { Link } from "react-router";

const schema = z.object({
  cart: z.array(z.optional(productSchema)),
});

export default function CartModal(props) {
  checkProps(schema, props);
  const { cart } = props;

  return (
    <Modal id="cart_modal" popover="auto">
      <h2>Products in Cart</h2>
      <ul>
        {!cart
          ? "loading..."
          : !cart.length
          ? "There's nothing here..."
          : cart.map((p) => (
              <ProductCard key={p.id + "-modal"} mode="cartModal" product={p} />
            ))}
      </ul>
      {cart?.length ? (
        <Link to="/cart">
          <Button
            onClick={(e) => {
              const popover = e.target.parentElement.parentElement
              if (popover.hidePopover) popover.hidePopover()
            }}
            className="important"
          >
            Buy now
          </Button>
        </Link>
      ) : (
        ""
      )}
    </Modal>
  );
}
