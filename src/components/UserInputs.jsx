import { calculateInvestmentResults } from "../util/investment";
import { useState } from "react";
export default function UserInputs() {
  function calculateResult() {
    let values = {
      initialInvestment: 1000,
      annualInvestment: 12000,
      expectedReturn: 6,
      duration: 12,
    };
    const x = calculateInvestmentResults(values);
    console.log(x);
  }
  calculateResult();
  return (
    <div id="user-input">
      <div className="input-group">
        <label>
          initialInvestment
          <input
            id="initialInvestment"
            name="initialInvestment"
            type="number"
            placeholder="Please enter your value"
          />
        </label>
        <label htmlFor="annualInvestment">
          annualInvestment
          <input
            id="annualInvestment"
            name="annualInvestment"
            type="number"
            placeholder="Please enter your value"
          />
        </label>
      </div>
      <div className="input-group">
        <label htmlFor="expectedReturn">
          expectedReturn
          <input
            type="number"
            id="expectedReturn"
            name="expectedReturn"
            placeholder="Please enter your value"
          />
        </label>
        <label htmlFor="duration">
          duration
          <input
            id="duration"
            name="duration"
            type="number"
            placeholder="Please enter your value"
          />
        </label>
      </div>
    </div>
  );
}
