import z from "zod";
import Modal from "../../shared_components/Modal";
import ProductCard, {
  productSchema,
} from "../../shared_components/ProductCard";
import checkProps from "../../checkProps";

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
    </Modal>
  );
}
