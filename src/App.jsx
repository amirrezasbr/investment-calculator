import Header from "./components/Header";
import Table from "./components/Table";
import UserInputs from "./components/UserInputs";
import { calculateInvestmentResults } from "./util/investment";
import { useState } from "react";

const Initial_Values = {
  initialInvestment: "",
  annualInvestment: "",
  expectedReturn: "",
  duration: "",
};

function App() {
  let [initialInvestmentsValue, setInvestmentValue] = useState(Initial_Values);

  const tableData = [...calculateInvestmentResults(initialInvestmentsValue)];
  console.log(typeof tableData);
  return (
    <main>
      <Header />
      <UserInputs onChange={setInvestmentValue} />
      <Table tableData={tableData} />
    </main>
  );
}

export default App;
