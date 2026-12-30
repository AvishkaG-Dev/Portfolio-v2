import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  :root{
    --pink: #231217;
    --black: #212121;
    --green: #23ce6b;
    --blue: #016fb9;
    --accent: #6cb8f0;
    --card: rgba(43, 43, 43, 0.75);
    --card-border: rgba(255, 255, 255, 0.08);
    --text: #ffffff;
    --on-green: #10241a;
    scroll-padding-top: 12rem;
    scroll-behavior: smooth;

    &.light{
      --green: #12803f;
      --accent: #016fb9;
      --card: rgba(255, 255, 255, 0.85);
      --card-border: rgba(0, 0, 0, 0.1);
      --text: #212121;
      --on-green: #ffffff;

      body{
        transition: 0.5s;
        background-color: #f5f5f5;
        color: var(--black);
      }

      .logo{
        color: var(--black);
      }

      header.header-fixed{
        transition: 0.5s;
        background-color: #f5f5f5d9;
        nav a:not(.button){
          color: black;
        }
        .menu,.menu:before, .menu:after{
          background-color: var(--black); 
        }
        .menu.active{
          background-color: transparent;
        }
      }

      footer.footer{
        transition: 0.5s;
        background-color: rgba(0,0,0,0.1);
        color: var(--black);
      }

      form{
        input,textarea{
          transition: 0.5s;
          border: solid 1px var(--black);
          color: var(--black);
          &::placeholder{
            transition: 0.5s;
            color: var(--black);
          }
        }
      }

    }
  }

  ul, li {
    text-decoration: none;
    list-style: none;
    margin: 0;
    padding:0;
  }

  *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html{
    font-size: 62.5%;
  }

  body{
    font-size: 1.6rem;
    -webkit-font-smoothing: antialiased;
    background-color: var(--black);
    color: #FFFF;
  }

  body, input, textarea, button{
    font-family: 'Red Hat Display', sans-serif;
    font-weight: 400;
  }

  a{
    text-decoration: none;
  }

  button, .button{
    border: none;
    cursor: pointer;
    background-color: var(--green);
    color: var(--on-green);
    border-radius: 2rem;
    font-weight: 500;
    transition: filter 0.25s;
    &:hover{
      filter: brightness(0.8);
    }
  }

  button:disabled, .button:disabled{
    filter: brightness(0.8);
    cursor: not-allowed;
  }


  .logo{
    font-size: 3rem;
    color: #FFFF;
    // &::first-letter{
    //   color: var(--green);
    // }
  }

  a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible{
    outline: 3px solid var(--accent);
    outline-offset: 3px;
  }

  .reveal{
    opacity: 0;
    transition: opacity 0.6s ease-out, transform 0.6s ease-out;
  }
  .reveal-up{ transform: translateY(30px); }
  .reveal-left{ transform: translateX(-30px); }
  .reveal-right{ transform: translateX(30px); }
  .reveal.shown{
    opacity: 1;
    transform: none;
  }

  @media (prefers-reduced-motion: reduce){
    :root{ scroll-behavior: auto; }
    *, *::before, *::after{
      animation: none !important;
      transition: none !important;
    }
    .reveal{ opacity: 1; transform: none; }
  }
`;
