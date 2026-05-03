import Header from "./components/Header";
import UserInputs from "./components/UserInputs";
import { useState } from "react";

const Initial_Values = {
  initialInvestment: "",
  annualInvestment: "",
  expectedReturn: "",
  duration: "",
};

function App() {
  let [initialInvestmentsValue, setInvestmentValue] = useState(Initial_Values);

  // function handleAnnualInvestmentValue(event) {
  //   event.preventDefault();
  //   setInvestmentValue({
  //     ...initialInvestmentsValue,
  //     annualInvestment: +event.target.value,
  //   });
  // }
  // function handleExpectedReturnValue(event) {
  //   event.preventDefault();
  //   setInvestmentValue({
  //     ...initialInvestmentsValue,
  //     expectedReturn: +event.target.value,
  //   });
  // }
  // function handleDurationValue(event) {
  //   event.preventDefault();
  //   setInvestmentValue({
  //     ...initialInvestmentsValue,
  //     duration: +event.target.value,
  //   });
  // }
  return (
    <main>
      <Header />
      <UserInputs onChange={setInvestmentValue} />
    </main>
  );
}

export default App;
