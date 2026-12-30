import styled from "styled-components";

export const Container = styled.section`
  margin-top: 12rem;
  display: grid;
  grid-template-columns: 3fr 2fr;
  align-items: start;
  gap: 4rem;

  h2 {
    margin-bottom: 2rem;
    font-size: 3rem;
    color: var(--green);
  }

  h3 {
    margin-top: 2rem;
    color: var(--green);
  }

  h4 {
    margin-top: 1.6rem;
  }

  p {
    margin-bottom: 1.4rem;
    font-size: 1.7rem;
    line-height: 1.6;
  }

  .hard-skills {
    margin-top: 1rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;

    li {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 0.6rem 1.2rem;
      font-size: 1.4rem;
      background: var(--card);
      border: 1px solid var(--card-border);
      border-radius: 999px;
    }

    img {
      object-fit: contain;
    }

    svg {
      color: var(--accent);
    }
  }

  .about-image img {
    display: block;
    width: 100%;
    height: auto;
  }

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 2rem;

    .about-image {
      order: -1;

      img {
        max-width: 28rem;
        margin: 0 auto;
      }
    }
  }
`;
