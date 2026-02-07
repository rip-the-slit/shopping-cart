import z from "zod";
import checkProps from "../checkProps";
import styled from "styled-components";

export const productSchema = z.object({
  image: z.httpUrl(),
  title: z.string(),
  description: z.string(),
  price: z.float32(),
});

const schema = z.object({
  mode: z.literal(["shop", "cart", "cartModal", "details"]),
  product: productSchema,
  setQuantity: z.function({
    input: [z.int()],
    output: z.undefined(),
  }),
});

export default function ProductCard(props) {
  checkProps(schema, props);
  const { mode, product, setQuantity } = props;

  return (
    <Wrapper>
      <img src={product.image} alt={"Image of " + product.title} />
      <section>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
      </section>
      <p>${product.price}</p>
    </Wrapper>
  );
}

const Wrapper = styled.li`
  padding: calc(var(--min-padding) * 2);
  display: grid;
  grid-template-rows: 10rem 1fr max-content;
  gap: .5rem;
  font-size: 1rem;
  border-radius: var(--round);
  cursor: pointer;

  &:hover {
    background-color: var(--gray-lighter);
  }

  & img {
    justify-self: center;
    max-height: 100%;
    object-fit: contain;
    aspect-ratio: square;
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
    background: var(--blue);
    color: white;
    border-radius: 1rem;
    padding: calc(var(--min-padding) * 0.2) calc(var(--min-padding) * 0.5);
  }
`;
