import styled from "styled-components";


export const Container = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.6rem;
  padding: 1.8rem 10rem;

  background-color: #212121d9;
  
  backdrop-filter: blur(6px);

  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;

  .logo{
    font-size: 2.4rem;
    white-space: nowrap;
  }

  nav{
    display: flex;
    align-items: center;
    gap: 0.8rem;
    a{
      color: #FFFF;
      padding: 0.6rem;
      font-family: 'Red Hat Display', sans-serif;
      font-size: 1.4rem;
      font-weight: 500;
      text-transform: uppercase;
      white-space: nowrap;
      transition: filter 0.25s;

      &.button{
        padding: 0.6rem 2rem;
        color: var(--on-green);
      }

      &:hover{
        filter: brightness(0.6);
      }
    }

  }

  .menu-button{
    display: none;
    place-items: center;
    width: 4.4rem;
    height: 4.4rem;
    background: none;
    z-index: 1;
  }

  .menu{
    width: 2rem;
    height: 0.2rem;
    background: #FFFF;
    position: relative;
    display: block;

    &:before{
      bottom: 0.5rem;
    }
    &:after{
      top: 0.5rem;
    }


    &.active:before{
      bottom: 0;
      transform: rotate(45deg);
    }

    &.active:after{
      top: 0;
      transform: rotate(135deg);
    }

    &.active{
      background-color: rgba(0, 0, 0, 0);
    }

  }

  .menu:before, .menu:after {
    content: "";
    display: block;
    position: absolute;
    width: 100%;
    height: 0.2rem;
    background: #FFFF;
    cursor: pointer;
    transition: .6s;
  }


  input[type=checkbox] {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  input:focus-visible + label{
    outline: 3px solid var(--accent);
    outline-offset: 3px;
  }

  label {
    cursor: pointer;
    flex-shrink: 0;
    font-size: 0; /* text is for screen readers */
    width: 55px;
    height: 30px;
    background: var(--green);
    display: block;
    justify-content: center;
    align-items: center;
    -webkit-border-radius: 100px;
    -moz-border-radius: 100px;
    border-radius: 100px;
    position: relative;
    margin-left: auto;
  }

  label:after {
    content: '';
    background: #FFF;
    width: 20px;
    height: 20px;
    -webkit-border-radius: 50%;
    -moz-border-radius: 50%;
    border-radius: 50%;
    position: absolute;
    top: 5px;
    left: 4px;
   transition: cubic-bezier(0.68, -0.55, 0.27, 01.55) 320ms;
  }

  input:checked + label {
    background: var(--pink);
  }

  input:checked + label:after {
    left: calc(100% - 5px);
    -webkit-transform: translateX(-100%);
    -moz-transform: translateX(-100%);
    -ms-transform: translateX(-100%);
    -o-transform: translateX(-100%);
    transform: translateX(-100%);
  }

  @media (max-width: 1400px){
    padding: 1.8rem 4rem;
  }

  @media (max-width: 1280px){
    padding: 1.2rem 3rem;

    .menu-button{
      display: grid;
    }

    nav {
      -ms-overflow-style: none;
      scrollbar-width: none;
      overflow: hidden;
      opacity: 0;
      visibility: hidden;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      position: fixed;
      width: 100%;
      height: 100dvh;
      top: 0;
      left: 0;
      transition: opacity 0.25s;
      background-color: #1b1b1b;

      a{
        font-size: 2rem;
        padding: 1rem;
      }

      &.active{
        opacity: 1;
        visibility: visible;
      }
    }
  }

  @media (max-width: 430px){
    gap: 1rem;
    padding: 1.2rem 1.6rem;

    .logo{
      font-size: 1.8rem;
      margin-right: auto;
    }

    label{
      margin-left: 0;
    }
  }
`
