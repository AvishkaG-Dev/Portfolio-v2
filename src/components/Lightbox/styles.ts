import styled from "styled-components";

export const Dialog = styled.dialog`
  margin: auto;
  padding: 0;
  border: none;
  border-radius: 1.2rem;
  background: #2b2b2b;
  color: #fff;
  width: min(110rem, 94vw);
  max-height: 92vh;
  overflow: auto;

  &::backdrop {
    background: rgba(0, 0, 0, 0.8);
  }

  .content {
    position: relative;
    padding: 5.6rem 2rem 2rem;
    text-align: center;
  }

  h3 {
    color: #23ce6b;
    font-size: 2.2rem;
  }

  p {
    margin-top: 0.6rem;
  }

  img {
    display: block;
    max-width: 100%;
    max-height: 68vh;
    margin: 1.6rem auto 0;
    border-radius: 0.8rem;
  }

  .close {
    position: absolute;
    top: 1rem;
    right: 1rem;
    width: 4rem;
    height: 4rem;
    font-size: 2.6rem;
    line-height: 1;
    background: rgba(255, 255, 255, 0.12);
    color: #fff;
  }

  .actions {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1.6rem;
    margin-top: 1.6rem;
  }

  .actions button,
  .actions a {
    padding: 0.8rem 2.4rem;
  }
`;
