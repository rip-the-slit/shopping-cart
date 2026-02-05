import styled from "styled-components"
import { Link } from "react-router"

export default function Home() {
    return <Wrapper>
        <h1>Find Everything You Need</h1>
        <Link to="./shop">Shop Now</Link>
    </Wrapper>
}

const Wrapper = styled.main`
    padding: var(--min-padding);
    display:flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    height: 100%;
    font-size: 2rem;
    text-align: center;
`