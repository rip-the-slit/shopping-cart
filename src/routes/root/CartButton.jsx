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
      </Button>
      {cart && <CartModal cart={cart} />}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  position: relative;
`