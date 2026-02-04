import styled from "styled-components";
import basketIcon from "./assets/basket.svg";
import Button from "./shared_components/Button";

export default function CartButton() {
  return (
    <Button>
      <a href="./">Cart</a>
      <img src={basketIcon} alt="Cart Icon" srcset="" />
    </Button>
  );
}
