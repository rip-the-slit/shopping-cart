import z from "zod";
import checkProps from "../checkProps";
import styled from "styled-components";
import Button from "./Button";
import { Form, redirect, useFetcher } from "react-router";
import { addToCart } from "../cart";
import deleteIcon from "../assets/delete.svg";

export const addAction = async ({ request, params }) => {
  const formData = await request.formData();
  const { quantity, intent } = Object.fromEntries(formData);
  addToCart(params.selectedId || 0, (q) => +q + +quantity);

  if (intent == "buy") return redirect("/cart");
};

export const productSchema = z.object({
  image: z.httpUrl(),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  quantity: z.optional(z.number().gte(1)),
  arrId: z.optional(z.number()),
});

const schema = z.object({
  mode: z.literal(["shop", "cart", "cartModal", "details"]),
  product: productSchema,
  selected: z.optional(z.boolean()),
});

export default function ProductCard(props) {
  checkProps(schema, props);
  const { mode, product, selected } = props;
  const fetcher = useFetcher();

  const productInfo = (
    <>
      <img src={product.image} alt={"Image of " + product.title} />
      <section>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
      </section>
    </>
  );
  const price = <p className="price">${product.price}</p>;
  const quantity = <strong>{"Qt: " + Number(product.quantity)}</strong>;
  const deleteButton = (
    <fetcher.Form method="post">
      <Button aria-label="Remove Product" name="id" value={product.arrId}>
        <img src={deleteIcon} alt="Remove Icon" />
      </Button>
    </fetcher.Form>
  );

  if (mode === "shop") {
    return (
      <ShopWrapper className={(selected && "selected") || ""}>
        {productInfo}
        {price}
      </ShopWrapper>
    );
  } else if (mode === "details") {
    return (
      <DetailsWrapper as="article" aria-label="Product Details">
        {productInfo}
        {price}
        <Form method="post">
          <input
            key={product.id + "-spinbutton"}
            type="number"
            placeholder="Set Quantity"
            min="1"
            name="quantity"
            required
          />
          <Button className="basic" name="intent" value="add">
            Add to cart
          </Button>
          <Button className="important" name="intent" value="buy">
            Buy now
          </Button>
        </Form>
      </DetailsWrapper>
    );
  } else if (mode === "cartModal") {
    return (
      <CartModalWrapper>
        {productInfo}
        <section>
          {price}
          {quantity}
        </section>
        {deleteButton}
      </CartModalWrapper>
    );
  } else if (mode === "cart") {
    return (
      <CartWrapper>
        {productInfo}
        {price}
        <Form method="post">
          <input
            onChange={(e) => {
              const form = e.target.parentElement;
              const button = form.querySelector("button");
              button.form.requestSubmit(button);
            }}
            key={product.id + "-spinbutton"}
            type="number"
            placeholder="Set Quantity"
            min="1"
            name="quantity"
            defaultValue={product.quantity}
            required
          />
          <button hidden name="id" value={product.arrId}></button>
        </Form>
        {deleteButton}
      </CartWrapper>
    );
  }
}

const BaseWrapper = styled.li`
  padding: calc(var(--min-padding) * 2);
  display: grid;
  gap: 0.5rem;
  font-size: 0.8rem;
  border-radius: var(--round);
  cursor: pointer;
  box-sizing: border-box;
  border: 1px solid transparent;

  &.selected {
    border: 1px solid var(--gray-light);
  }

  &:hover {
    background-color: var(--gray-lighter);
  }

  & img {
    justify-self: center;
    max-height: 100%;
    object-fit: contain;
  }

  & h2,
  & p {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  & h2 {
    -webkit-line-clamp: 1;
  }

  & section p {
    -webkit-line-clamp: 3;
    color: var(--gray);
    word-break: break-word;
  }

  & .price {
    justify-self: left;
    font-size: 1rem;
    background: var(--blue);
    color: white;
    border-radius: 1rem;
    padding: calc(var(--min-padding) * 0.2) calc(var(--min-padding) * 0.5);
  }

  & form {
    display: flex;
    gap: calc(var(--min-gap) * 0.5);
    justify-content: space-between;
  }
`;

const ShopWrapper = styled(BaseWrapper)`
  grid-template-rows: 10rem 1fr max-content;
`;

const DetailsWrapper = styled(BaseWrapper)`
  background-color: white;
  grid-template-rows: 20rem max-content max-content;
  gap: calc(var(--min-gap) * 0.5);
  align-self: flex-start;
  position: sticky;
  top: var(--min-padding);
  max-height: calc(100vh - (var(--min-padding) * 2));
  overflow-y: auto;
  font-size: 1rem;
  box-shadow: var(--shadow);
  cursor: auto;

  &:hover {
    background: white;
  }

  & h2 {
    -webkit-line-clamp: 2;
  }

  & section p {
    -webkit-line-clamp: 5;
  }

  & .price {
    font-size: 1.5rem;
    border-radius: calc(var(--round) * 2);
    position: absolute;
    top: 18rem;
    right: calc(var(--min-padding) * 2);
  }

  @media (max-width: 800px) {
    & {
      position: fixed;
      inset: unset;
      bottom: var(--min-padding);
      font-size: 0.8rem;

      grid-template-columns: 5rem 1fr;
      grid-template-rows: 6rem 2rem;
      align-content: center;
    }

    & section {
      grid-column: 2;
    }

    & form {
      width: 100%;
      grid-row: 2;
      grid-column: 1 / 3;
    }

    & form > * {
      flex-grow: 1;
    }

    & form > input {
      min-width: 5ch;
      flex-grow: 2;
    }

    & h2 {
      -webkit-line-clamp: 1;
    }

    & section p {
      -webkit-line-clamp: 3;
    }

    & .price {
    font-size: 0.8rem;
    border-radius: calc(var(--round));
    top: 5rem;
    left: calc(var(--min-padding) * 2);
  }
  }
`;

const CartModalWrapper = styled(BaseWrapper)`
  padding: calc(var(--min-padding) * 0.5);
  grid-template-columns: 5rem 1fr max-content 3rem;
  grid-template-rows: 4rem;
  gap: calc(var(--min-gap) * 0.2);
  font-size: 0.7rem;
  align-items: center;
  cursor: auto;

  & strong,
  & .price {
    font-size: 0.8rem;
  }

  & img {
    max-width: 80%;
  }

  & section p {
    -webkit-line-clamp: 2;
  }
`;

const CartWrapper = styled(CartModalWrapper)`
  padding: calc(var(--min-padding) * 0.5);
  grid-template-columns: 5rem 1fr repeat(2, max-content) 3rem;
  grid-template-rows: 8rem;
  font-size: 0.8rem;
  max-width: 60rem;

  & strong,
  & .price {
    font-size: 1rem;
  }

  & section p {
    -webkit-line-clamp: 3;
  }

  & input {
    width: 5ch;
  }
`;
