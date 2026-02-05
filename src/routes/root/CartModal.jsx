import z from "zod";
import Modal from "../../shared_components/Modal";
import checkProps from "../../checkProps";

export default function CartModal(props) {
  return (
    <Modal id="cart_modal" popover="auto">
      <h2>Products in Cart</h2>
    </Modal>
  );
}
