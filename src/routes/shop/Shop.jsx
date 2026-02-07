import styled from "styled-components";
import { Link, useOutletContext } from "react-router";
import z from "zod";
import checkProps from "../../checkProps";
import ProductCard, {
  productSchema,
} from "../../shared_components/ProductCard";

const schema = z.array(productSchema);

export default function Shop() {
  const store = useOutletContext();
  store && checkProps(schema, store);

  return (
    <Wrapper>
      {!store ? (
        "loading"
      ) : (
        <>
          <ul aria-label="Product Listing">
            {store.map((item) => (
              <ProductCard key={item.id} mode="shop" product={item} />
            ))}
          </ul>
          <ProductCard mode="details" product={store[0]} />
        </>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.main`
  display: grid;
  grid-template-columns: 1fr 30rem;
  padding: var(--min-padding);

  & > ul {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    grid-auto-rows: min-content;
  }
`;
