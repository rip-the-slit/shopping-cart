import styled from "styled-components";
import basketIcon from "../../assets/basket.svg";
import CartModal from "./CartModal";
import Button from "../../shared_components/Button";
import { useEffect, useState } from "react";

export default function CartButton({cart}) {
  return (
    <Wrapper>
      <Button className="basic" popoverTarget="cart_modal" aria-label="Open Cart">
        <a href="./">Cart</a>
        <img src={basketIcon} alt="Cart Icon" />
        <p aria-label="Products in Cart" className="badge">{(cart && cart.length) || 0}</p>
      </Button>
      {cart && <CartModal cart={cart} />}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  position: relative;

  & .badge {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: var(--blue);
    color: white;
    border-radius: 50%;
    width: 1rem;
    height: 1rem;
    font-size: 0.7rem;
    position: absolute;
    bottom: 0.5rem;
    right: 0.5rem;
  }
`