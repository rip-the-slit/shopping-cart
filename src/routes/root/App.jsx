import { useState } from "react";
import styled from "styled-components";
import CartButton from "./CartButton";
import { Outlet, Link, useLoaderData } from "react-router";
import useProductData from "./useProductData";
import { addToCart, getCart } from "../../cart";

export const rootAction = async ({ request }) => {
  const formData = await request.formData();
  const { quantity, id } = Object.fromEntries(formData);
  debugger;
  addToCart(id || 0, (q) => quantity || 0);
};

export const rootLoader = () => {
  return getCart();
};

function App() {
  const store = useProductData();
  const cart = useLoaderData();

  return (
    <Wrapper>
      <NavWrapper>
        <section>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
        </section>
        <CartButton
          cart={
            store &&
            cart.map((p) => ({
              ...store[p.id],
              quantity: Number(p.quantity),
              arrId: Number(p.id),
            }))
          }
        />
      </NavWrapper>
      <Outlet context={store} />
    </Wrapper>
  );
}

const Wrapper = styled.section`
  height: 100vh;
`;

const NavWrapper = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--min-padding);
  gap: calc(var(--min-gap) * 2);
  & a,
  & a:visited {
    color: black;
    text-decoration: underline wavy black 2px;
  }

  & > section {
    display: flex;
    gap: var(--min-gap);
  }
`;

export default App;
