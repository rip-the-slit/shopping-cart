import styled from "styled-components";
import { Wrapper as ShopWrapper } from "../shop/Shop";
import ProductCard, {
  productSchema,
} from "../../shared_components/ProductCard";
import { Link, useOutletContext } from "react-router";
import z from "zod";
import checkProps from "../../checkProps";

const schema = z.array(productSchema);

export default function Cart() {
  const { cart } = useOutletContext();
  cart && checkProps(schema, cart);

  return (
    <Wrapper>
      {!cart ? (
        "loading..."
      ) : (
        !cart.length ? "Your cart is empty" :
        <ul aria-label="Cart Product Listing">
          {cart.map((item, i) => (
            <ProductCard
              key={item.id + "-cart"}
              mode="cart"
              product={item}
            />
          ))}
        </ul>
      )}
    </Wrapper>
  );
}

const Wrapper = styled(ShopWrapper)`
 & > ul {
  display: flex;
  flex-direction: column;
 }
  
`;
