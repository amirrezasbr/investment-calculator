import { calculateInvestmentResults } from "../util/investment";

export default function UserInputs({ onChange }) {
  function calculateResult() {
    const x = calculateInvestmentResults(initialInvestmentsValue);
    console.log(x);
  }
  function handleChangeInputs(event) {
    console.log("test", event);
    event.preventDefault();

    const { name, value } = event.target;

    onChange((prev) => ({
      ...prev,
      [name]: +value,
    }));
    console.log(onChange);
  }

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
            onChange={handleChangeInputs}
          />
        </label>
        <label htmlFor="annualInvestment">
          annual Investment
          <input
            id="annualInvestment"
            name="annualInvestment"
            type="number"
            placeholder="Please enter your value"
            onChange={handleChangeInputs}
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
            onChange={handleChangeInputs}
          />
        </label>
        <label htmlFor="duration">
          duration
          <input
            id="duration"
            name="duration"
            type="number"
            placeholder="Please enter your value"
            onChange={handleChangeInputs}
          />
        </label>
      </div>
    </form>
  );
}
