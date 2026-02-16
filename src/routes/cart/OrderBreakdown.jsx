import styled from "styled-components";
import { productSchema } from "../../shared_components/ProductCard";
import z from "zod";
import { Form, useOutletContext } from "react-router";
import checkProps from "../../checkProps";
import Button from "../../shared_components/Button";

const schema = z.array(productSchema);

export default function OrderBreakdown() {
  const { cart } = useOutletContext();
  cart && checkProps(schema, cart);

  return (
    <Wrapper>
      <h1>Order Breakdown</h1>
      <ul>
        {cart.map((item) => (
          <li key={item.id + "-order"}>
            <section>
              <h2>{item.title}</h2>
              <strong>Qt: {item.quantity}</strong>
            </section>
            <strong>${item.price * item.quantity}</strong>
          </li>
        ))}
        <li key="total">
          <h2>Total: </h2>
          <strong>
            $
            {cart
              .reduce((acc, item) => acc + item.price * item.quantity, 0)
              .toFixed(2)}
          </strong>
        </li>
      </ul>
      <Form method="post">
        <Button className="important" name="id" value="-1">
          Checkout
        </Button>
      </Form>
    </Wrapper>
  );
}

const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  gap: var(--min-gap);
  align-self: flex-start;
  position: sticky;
  top: var(--min-padding);
  max-height: calc(100vh - (var(--min-padding) * 2));
  overflow-y: auto;
  border-radius: var(--round);
  padding: calc(var(--min-padding) * 2);
  box-shadow: var(--shadow);
  font-size: 1rem;
  background-color: white;

  & h1 {
    font-size: 2rem;
  }

  & h2 {
    font-size: 1rem;
  }

  & section {
    display: flex;
    color: var(--gray);
    max-width: 20rem;
    gap: calc(var(--min-gap) * 0.2);
  }

  & section h2 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
    -webkit-line-clamp: 1;
  }

  & section strong {
    color: #0000006a;
    white-space: nowrap;
  }

  & li {
    display: grid;
    grid-template-columns: 1fr 10ch;
    gap: calc(var(--min-gap) * 0.5);
  }

  & li > strong {
    justify-self: end;
  }

  & ul > li:last-child {
    margin-top: 0.2rem;
  }

  & ul > li:last-child > * {
    font-size: 1.3rem;
  }

  @media (max-width: 800px) {
    & {
      position: fixed;
      inset: unset;
      bottom: var(--min-padding);
      font-size: 0.8rem;
      width: 100%;
      max-height: 15rem;
    }
  }
`;
