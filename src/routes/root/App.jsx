import { useState } from "react";
import styled from "styled-components";
import CartButton from "./CartButton";
import { Outlet, Link } from "react-router";
import useProductData from "./useProductData";

function App() {
  const store = useProductData();

  return (
    <Wrapper>
      <NavWrapper>
        <section>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
        </section>
        <CartButton />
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
