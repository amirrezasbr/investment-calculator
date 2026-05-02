import { calculateInvestmentResults } from "../util/investment";
import { useState } from "react";
const Intial_Values = {
  initialInvestment: "",
  annualInvestment: "",
  expectedReturn: "",
  duration: "",
};
export default function UserInputs() {
  let [initialInvestmentsValue, setInvestmentValue] = useState(Intial_Values);

  function calculateResult() {
    const x = calculateInvestmentResults(initialInvestmentsValue);
    console.log(x);
  }

  function handleInitialInvestmentValue(event) {
    event.preventDefault();
    console.log(typeof +event.target.value);
    setInvestmentValue({
      ...initialInvestmentsValue,
      initialInvestment: +event.target.value,
    });
  }
  function handleAnnualInvestmentValue(event) {
    event.preventDefault();
    setInvestmentValue({
      ...initialInvestmentsValue,
      annualInvestment: +event.target.value,
    });
  }
  function handleExpectedReturnValue(event) {
    event.preventDefault();
    setInvestmentValue({
      ...initialInvestmentsValue,
      expectedReturn: +event.target.value,
    });
  }
  function handleDurationValue(event) {
    event.preventDefault();
    setInvestmentValue({
      ...initialInvestmentsValue,
      duration: +event.target.value,
    });
  }

  calculateResult();

  return (
    <form id="user-input">
      <div className="input-group">
        <label>
          initial Investment
          <input
            id="initialInvestment"
            name="initialInvestment"
            type="number"
            placeholder="Please enter your value"
            onChange={handleInitialInvestmentValue}
          />
        </label>
        <label htmlFor="annualInvestment">
          annual Investment
          <input
            id="annualInvestment"
            name="annualInvestment"
            type="number"
            placeholder="Please enter your value"
            onChange={handleAnnualInvestmentValue}
          />
        </label>
      </div>
      <div className="input-group">
        <label htmlFor="expectedReturn">
          expected Return
          <input
            type="number"
            id="expectedReturn"
            name="expectedReturn"
            placeholder="Please enter your value"
            onChange={handleExpectedReturnValue}
          />
        </label>
        <label htmlFor="duration">
          duration
          <input
            id="duration"
            name="duration"
            type="number"
            placeholder="Please enter your value"
            onChange={handleDurationValue}
          />
        </label>
      </div>
    </form>
  );
}
