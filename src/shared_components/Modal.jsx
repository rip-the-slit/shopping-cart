import styled from "styled-components";

export default styled.section`
  flex-direction: column;
  align-items: center;
  gap: calc(var(--min-gap) * 0.5);
  border: 0;
  padding-block: var(--min-padding);
  border-radius: var(--round);
  box-shadow: var(--shadow);
  background-color: var(--gray-lighter);
  width: 26rem;
  min-height: 10rem;

  & > h2 {
    text-align: center;
  }

  & > ul {
    max-height: 20rem;
    overflow-y: auto;
  }

  &:popover-open {
    display: flex;
    inset: unset;
    top: 4rem;
    left: calc(var(--min-padding) + 1rem);
  }
`;
