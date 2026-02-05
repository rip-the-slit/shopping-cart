import { useRouteError } from "react-router";
import styled from "styled-components";

export default function Error() {
  const error = useRouteError();
  console.error(error);

  return (
    <Wrapper id="error-page">
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>{error.statusText || error.message}</p>
      <a href="./">Home</a>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  padding: var(--min-padding);
`;
