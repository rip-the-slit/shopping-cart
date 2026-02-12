import styled from "styled-components";

export default styled.section`
  border: 0;
  padding: var(--min-padding);
  border-radius: var(--round);
  box-shadow: var(--shadow);
  background-color: var(--gray-lighter);
  width: 25rem;
  min-height: 10rem;

  & > h2 {
      text-align: center;
  }

  &:popover-open {
    inset: unset;
    top: 4rem;
    right: calc(var(--min-padding) + 1rem);
  }
`;
