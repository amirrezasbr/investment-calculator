import Header from "./components/Header";
import Table from "./components/Table";
import UserInputs from "./components/UserInputs";
import { useState } from "react";

const Initial_Values = {
  initialInvestment: 10000,
  annualInvestment: 1200,
  expectedReturn: 6,
  duration: 10,
};

function App() {
  let [initialInvestmentsValue, setInvestmentValue] = useState(Initial_Values);
  //maxi solution

  const inputIsValid = initialInvestmentsValue.duration >= 1;
  function handleChange(inputIdentifier, newValue) {
    setInvestmentValue((prevUserInput) => {
      return {
        ...prevUserInput,
        [inputIdentifier]: +newValue,
      };
    });
    // const { name, value } = event.target;

    // onChange((prev) => ({
    //   ...prev,
    //   [name]: +value,
    // }));
  }
  // const tableData = [...calculateInvestmentResults(initialInvestmentsValue)];
  return (
    <main>
      <Header />
      <UserInputs
        initialInvestmentsValue={initialInvestmentsValue}
        onChange={handleChange}
      />
      {!inputIsValid && (
        <p className="center">Please enter a duration greater than zero</p>
      )}
      {inputIsValid && <Table tableData={initialInvestmentsValue} />}
    </main>
  );
}

export default App;
