import styled from "styled-components";
import { Link, useOutletContext, useParams } from "react-router";
import z from "zod";
import checkProps from "../../checkProps";
import ProductCard, {
  productSchema,
} from "../../shared_components/ProductCard";

const schema = z.array(productSchema);

export default function Shop() {
  const { store } = useOutletContext();
  store && checkProps(schema, store);

  const selectedId = useParams()?.selectedId || 0;

  return (
    <Wrapper>
      {!store ? (
        "loading"
      ) : (
        <>
          <ul aria-label="Product Listing">
            {store.map((item, i) => (
              <Link key={item.id + "-shop"} to={"/shop/" + i}>
                <ProductCard
                  mode="shop"
                  product={item}
                  selected={i == selectedId}
                />
              </Link>
            ))}
          </ul>
          <ProductCard
            key={selectedId + "-selected"}
            mode="details"
            product={store[selectedId]}
          />
        </>
      )}
    </Wrapper>
  );
}

export const Wrapper = styled.main`
  display: grid;
  grid-template-columns: 1fr 30rem;
  gap: var(--min-gap);
  padding: var(--min-padding);

  & > ul {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    grid-auto-rows: min-content;
    gap: calc(var(--min-gap) * 0.5);
  }

  @media (max-width: 800px) {
    & {
      grid-template-columns: 1fr;
      grid-template-rows: 1fr 10rem;
    }
  }
`;
