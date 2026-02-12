import z from "zod";
import checkProps from "../checkProps";
import styled from "styled-components";
import Button from "./Button";
import { Form, redirect, useFetcher } from "react-router";
import { addToCart } from "../cart";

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
      <p>${product.price}</p>
    </>
  );

  if (mode === "shop") {
    return (
      <ShopWrapper className={(selected && "selected") || ""}>
        {productInfo}
      </ShopWrapper>
    );
  } else if (mode === "details") {
    return (
      <DetailsWrapper as="article" aria-label="Product Details">
        {productInfo}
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
        <strong>{"Qt: " + Number(product.quantity)}</strong>
        <fetcher.Form method="post">
          <Button aria-label="Remove Product" name="id" value={product.arrId}>
            -
          </Button>
        </fetcher.Form>
      </CartModalWrapper>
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

  & > p {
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
  grid-template-rows: 20rem max-content max-content;
  gap: calc(var(--min-gap) * 0.5);
  align-self: flex-start;
  position: sticky;
  top: 0;
  font-size: 1rem;
  box-shadow: var(--shadow);
  cursor: auto;

  &:hover {
    background: initial;
  }

  & h2 {
    -webkit-line-clamp: 2;
  }

  & section p {
    -webkit-line-clamp: 5;
  }

  & > p {
    font-size: 1.5rem;
    border-radius: calc(var(--round) * 2);
    position: absolute;
    top: 18rem;
    right: calc(var(--min-padding) * 2);
  }
`;

const CartModalWrapper = styled(BaseWrapper)`
  padding: calc(var(--min-padding) * 0.5);
  grid-template-columns: 5rem 10rem repeat(3, 1fr);
  align-items: center;

  & img {
    max-width: 80%;
  }
`;
