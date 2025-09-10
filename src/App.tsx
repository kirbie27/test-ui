import React from "react";
import logo from "./logo.svg";
import "./App.css";
import {
  ButtonContainer,
  Button,
  LucidButton,
  HollowButton,
  YellowButton,
} from "lucid-web-component-library";
function App() {
  const handleClick = (e: any) => {
    console.log(e);
    console.log("Class names:", e.currentTarget.className);
  };
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <div className="bg-gradient-to-r from-pink-500 to-purple-500">
          Edit{" "}
          <code className="bg-gray-100 text-pink-600 px-1 rounded">
            src/App.tsx
          </code>{" "}
          and save to reload.
        </div>

        <ButtonContainer onClick={handleClick}>
          <LucidButton
            onClick={() => alert("YES BOY")}
            ref={(el) => {
              if (el) console.log(el.className);
            }}
          >
            KIRBY
          </LucidButton>
          <HollowButton onClick={handleClick}>YO HOLLOW </HollowButton>
          <Button onClick={handleClick}>Button</Button>
          <YellowButton text="yo" />
        </ButtonContainer>
      </header>
    </div>
  );
}

export default App;
