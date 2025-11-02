import React, { useState } from "react";
import "./App.css";


function Display({ value }) {
  return <div className="display">{value}</div>;
}


function Button({ label, onClick, className }) {
  return (
    <button
      className={`button${className ? " " + className : ""}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default function App() {
  const [display, setDisplay] = useState("");
  const [currentStep, setCurrentStep] = useState("first");
  const [firstNum, setFirstNum] = useState("");
  const [operator, setOperator] = useState("");
  const [secondNum, setSecondNum] = useState("");
  const [result, setResult] = useState("");

  const handleNumberClick = (num) => {
    if (currentStep === "first") {
      const newFirst = firstNum + num;
      setFirstNum(newFirst);
      setDisplay(newFirst);
    } else if (currentStep === "operator") {
      setSecondNum(num);
      setDisplay(num);
      setCurrentStep("second");
    } else if (currentStep === "second") {
      const newSecond = secondNum + num;
      setSecondNum(newSecond);
      setDisplay(newSecond);
    } else if (result !== "") {
      setFirstNum(num);
      setOperator("");
      setSecondNum("");
      setResult("");
      setDisplay(num);
      setCurrentStep("first");
    }
  };


  const handleOperatorClick = (op) => {
    if (firstNum !== "") {
      setOperator(op);
      setDisplay(op);
      setCurrentStep("operator");
    }
  };


  const handleEqualsClick = () => {
    if (firstNum && operator && secondNum) {
      const a = Number(firstNum);
      const b = Number(secondNum);
      let res = "";
      switch (operator) {
        case "+": res = (a + b).toString(); break;
        case "-": res = (a - b).toString(); break;
        case "*": res = (a * b).toString(); break;
        case "/": res = b === 0 ? "Error" : (a / b).toString(); break;
        default: res = "";
      }
      setResult(res);
      setDisplay(res);
      setCurrentStep("result");
    }
  };


  const handleClearClick = () => {
    setFirstNum("");
    setOperator("");
    setSecondNum("");
    setResult("");
    setDisplay("");
    setCurrentStep("first");
  };


  const handleSurnameClick = () => {
    setDisplay("IAN PAULO VENASQUEZ");
  };

  return (
    <div className="container">
      <h1 className="title">Calculator of IAN PAULO VENASQUEZ - IT3B</h1>
      <div className="calculator">
        <Display value={display} />
        <div className="keypad">
          <Button label="7" onClick={() => handleNumberClick("7")} />
          <Button label="8" onClick={() => handleNumberClick("8")} />
          <Button label="9" onClick={() => handleNumberClick("9")} />
          <Button label="÷" onClick={() => handleOperatorClick("/")} />

          <Button label="4" onClick={() => handleNumberClick("4")} />
          <Button label="5" onClick={() => handleNumberClick("5")} />
          <Button label="6" onClick={() => handleNumberClick("6")} />
          <Button label="*" onClick={() => handleOperatorClick("*")} />

          <Button label="1" onClick={() => handleNumberClick("1")} />
          <Button label="2" onClick={() => handleNumberClick("2")} />
          <Button label="3" onClick={() => handleNumberClick("3")} />
          <Button label="-" onClick={() => handleOperatorClick("-")} />

          <Button label="C" className="clear" onClick={handleClearClick} />
          <Button label="0" onClick={() => handleNumberClick("0")} />
          <Button label="=" className="equals" onClick={handleEqualsClick} />
          <Button label="+" onClick={() => handleOperatorClick("+")} />
        </div>
        <Button
          label="VENASQUEZ"
          className="surname"
          onClick={handleSurnameClick}
        />
      </div>
    </div>
  );
}