import React, { useState } from "react";
import "./Calculator.css"; // Optional CSS file

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleOperation = (operator) => {
    // Clear previous errors
    setError("");
    setResult("");

    // Validation
    if (num1 === "" || num2 === "") {
      setError("Please enter both numbers.");
      return;
    }

    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setError("Only numeric values are allowed.");
      return;
    }

    switch (operator) {
      case "add":
        setResult(a + b);
        break;
      case "subtract":
        setResult(a - b);
        break;
      case "multiply":
        setResult(a * b);
        break;
      case "divide":
        if (b === 0) {
          setError("Cannot divide by zero.");
        } else {
          setResult(a / b);
        }
        break;
      default:
        break;
    }
  };

  return (
    <div className="calculator">
      <h2>React Calculator</h2>

      <div className="input-section">
        <input
          type="number"
          placeholder="Enter Number 1"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter Number 2"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
      </div>

      <div className="button-section">
        <button onClick={() => handleOperation("add")}>Add</button>
        <button onClick={() => handleOperation("subtract")}>Subtract</button>
        <button onClick={() => handleOperation("multiply")}>Multiply</button>
        <button onClick={() => handleOperation("divide")}>Divide</button>
      </div>

      <div className="result-section">
        {error && <p className="error">{error}</p>}
        {result !== "" && !error && <p>Result: {result}</p>}
      </div>
    </div>
  );
}

export default Calculator;
