export default function UserInputs({ onChange }) {
  function handleChangeInputs(event) {
    event.preventDefault();

    const { name, value } = event.target;

    onChange((prev) => ({
      ...prev,
      [name]: +value,
    }));
  }

  return (
    // <section id="user-input">

    <form id="user-input">
      {/* my solution */}
      {/* <div className="input-group">
        <label>
          initial Investment
          <input
            id="initialInvestment"
            name="initialInvestment"
            type="number"
            placeholder="Please enter your value"
            required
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
            required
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
            required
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
            required
            onChange={handleChangeInputs}
          />
        </label>
      </div> */}
      {/* maxi millian solution */}
      <div className="input-group">
        <p>
          <label>initial Investment</label>
          <input
            id="initialInvestment"
            name="initialInvestment"
            type="number"
            placeholder="Please enter your value"
            required
            onChange={handleChangeInputs}
          />
        </p>
        <p>
          <label htmlFor="annualInvestment">annual Investment</label>
          <input
            id="annualInvestment"
            name="annualInvestment"
            type="number"
            placeholder="Please enter your value"
            required
            onChange={handleChangeInputs}
          />
        </p>
      </div>
      <div className="input-group">
        <p>
          <label htmlFor="expectedReturn">expected Return</label>
          <input
            type="number"
            id="expectedReturn"
            name="expectedReturn"
            placeholder="Please enter your value"
            required
            onChange={handleChangeInputs}
          />
        </p>
        <p>
          <label htmlFor="duration">duration</label>
          <input
            id="duration"
            name="duration"
            type="number"
            placeholder="Please enter your value"
            required
            onChange={handleChangeInputs}
          />
        </p>
      </div>
    </form>
  );
}
