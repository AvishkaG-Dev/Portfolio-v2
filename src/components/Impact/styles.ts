import styled from "styled-components";

export const Container = styled.section`
  margin-top: 8rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(24rem, 1fr));
  gap: 2rem;

  > div {
    padding: 2.4rem;
    text-align: center;
    background: var(--card);
    border: 1px solid var(--card-border);
    border-radius: 1.2rem;
  }

  .value {
    font-size: 3.6rem;
    font-weight: 700;
    color: var(--green);
  }
`;
