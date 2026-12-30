import styled from "styled-components";

export const Container = styled.section`
  margin-top: 12rem;

  h2 {
    text-align: center;
    font-size: 3rem;
    margin-bottom: 3rem;
    color: var(--green);
  }

  .projects {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, max(34rem, 30%)), 1fr));
    gap: 2rem;
  }

  .project {
    display: flex;
    flex-direction: column;
    padding: 2rem;
    background: var(--card);
    border: 1px solid var(--card-border);
    border-radius: 1.2rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    color: var(--text);
  }

  .project.shown:hover {
    border-color: var(--green);
  }

  header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
    min-height: 7.6rem;
    margin-bottom: 1.6rem;
  }

  .Project-title {
    font-size: 2rem;
    line-height: 1.25;
    color: var(--green);
  }

  .Project-category {
    margin-top: 0.4rem;
    font-size: 1.4rem;
    color: var(--accent);
  }

  .project-links {
    display: flex;
    gap: 1rem;

    img {
      display: block;
      width: 3.2rem;
      height: 3.2rem;
    }
  }

  .image-container {
    position: relative;
    aspect-ratio: 16 / 9;
    border-radius: 0.8rem;
    overflow: hidden;
    background: #1b1b1b;
  }

  .image-button {
    display: block;
    width: 100%;
    height: 100%;
    background: none;
    border-radius: 0;
    cursor: zoom-in;

    &:focus-visible {
      outline-offset: -3px;
    }

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
    }
  }

  .placeholder {
    display: grid;
    place-items: center;
    height: 100%;
    padding: 2rem;
    text-align: center;
    font-size: 2.8rem;
    font-weight: 700;
    color: #fff;
    background: linear-gradient(135deg, #0d4a35, #0b3a5c);
  }

  .image-controls {
    position: absolute;
    left: 50%;
    bottom: 0.8rem;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 0.4rem;
    background: rgba(0, 0, 0, 0.75);
    border-radius: 999px;
    color: #fff;
    font-size: 1.3rem;
    white-space: nowrap;

    button {
      width: 3.6rem;
      height: 3.6rem;
      background: none;
      color: #fff;
      font-size: 2.2rem;
      line-height: 1;
    }
  }

  .description {
    margin: 1.6rem 0;
    font-size: 1.5rem;
    line-height: 1.55;
  }

  .tech-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-top: auto;

    li {
      padding: 0.3rem 1rem;
      font-size: 1.2rem;
      border: 1px solid var(--card-border);
      border-radius: 999px;
    }
  }

  .show-all-container {
    display: flex;
    justify-content: center;
    margin-top: 3rem;

    button {
      padding: 1rem 4rem;
    }
  }
`;
