import styled from "styled-components";

export const Container = styled.section`
  margin-top: 12rem;

  h2 {
    text-align: center;
    font-size: 3rem;
    margin-bottom: 3rem;
    color: var(--green);
  }

  .certifications {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(26rem, 100%), 1fr));
    gap: 2rem;
  }

  .certification {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 2rem;
    text-align: center;
    background: var(--card);
    border: 1px solid var(--card-border);
    border-radius: 1.2rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    color: var(--text);
    font-size: 1.4rem;
  }

  .certification.shown:hover {
    border-color: var(--green);
  }

  .cert-image {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: contain;
    border-radius: 0.6rem;
  }

  .cert-name {
    font-size: 1.9rem;
    color: var(--green);
  }

  .cert-issuer {
    color: var(--accent);
  }

  .view-button {
    margin-top: auto;
    align-self: center;
    padding: 0.8rem 2rem;
  }
`;
