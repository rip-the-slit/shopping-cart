import styled from "styled-components";
import { Wrapper as ShopWrapper } from "../shop/Shop";
import ProductCard, {
  productSchema,
} from "../../shared_components/ProductCard";
import { Link, useOutletContext } from "react-router";
import z from "zod";
import checkProps from "../../checkProps";
import OrderBreakdown from "./OrderBreakdown";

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
        <>
        <ul aria-label="Cart Product Listing">
          {cart.map((item, i) => (
            <ProductCard
              key={item.id + "-cart"}
              mode="cart"
              product={item}
            />
          ))}
        </ul>
        <OrderBreakdown/>
        </>
      )}
    </Wrapper>
  );
}

const Wrapper = styled(ShopWrapper)`
 & > ul {
  padding-top: 3rem;
  display: flex;
  flex-direction: column;
 }
  
`;
