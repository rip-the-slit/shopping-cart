import styled from "styled-components";

export default styled.button`
  display: flex;
  align-items: center;
  gap: calc(var(--min-gap) * 0.25);
  padding: calc(var(--min-padding) * 0.25) calc(var(--min-padding) * 0.5);
  background-color: transparent;
  border: 0;
  cursor: pointer;

  & > a {
    pointer-events: none;
  }

  &.basic:hover, &.important {
    background-color: black;
  }

  &.basic:hover > :not(.badge) {
    filter: invert();
  }

  &.basic {
    border: 1px solid black;
  }

  &.basic:hover, &.important {
    color: white;
  }
`;
