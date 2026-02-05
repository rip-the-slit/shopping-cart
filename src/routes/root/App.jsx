import { useState } from "react";
import styled from "styled-components";
import CartButton from "./CartButton";
import { Outlet } from "react-router";

function App() {
  return (
    <Wrapper>
      <NavWrapper>
        <section>
          <a href="./">Home</a>
          <a href="./">Shop</a>
        </section>
        <CartButton />
      </NavWrapper>
      <Outlet />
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

  & > section {
    display: flex;
    gap: var(--min-gap);
  }
`;

export default App;
