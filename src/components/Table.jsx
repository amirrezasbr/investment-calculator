import { formatter } from "../util/investment";
import { calculateInvestmentResults } from "../util/investment.js";
//maxi solution
export default function Table({ tableData }) {
  const result = calculateInvestmentResults(tableData);
  const initialInvestment =
    result[0].valueEndOfYear - result[0].interest - result[0].annualInvestment;
  //   console.log(tableData);
  return (
    <table id="result" className={"center"}>
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {result.map((yearData) => {
          const totalInterest =
            yearData.valueEndOfYear -
            yearData.annualInvestment * yearData.year -
            initialInvestment;

          const totalAmountInvested = yearData.valueEndOfYear - totalInterest;
          return (
            <tr key={yearData.year}>
              <td>{yearData.year}</td>
              <td>{formatter.format(yearData.valueEndOfYear)}</td>
              <td>{formatter.format(yearData.interest)}</td>
              <td>{formatter.format(totalInterest)}</td>
              <td>{formatter.format(totalAmountInvested)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
//my solution

// import { formatter } from "../util/investment";
// export default function Table({ tableData }) {
//   //   console.log(tableData);
//   return (
//     <>
//       {tableData.map((tableItem) => (
//         <table id="result">
//           <thead>
//             <tr>
//               <th>year</th>
//               <th>interest</th>
//               <th>valueEndOfYear</th>
//               <th>annualInvestment</th>
//             </tr>
//           </thead>
//           <tbody key={tableItem.year}>
//             <tr>
//               <td>{tableItem.year}</td>
//               <td>{formatter.format(tableItem.interest)}</td>
//               <td>{formatter.format(tableItem.valueEndOfYear)}</td>
//               <td>{formatter.format(tableItem.annualInvestment)}</td>
//             </tr>
//           </tbody>
//         </table>
//       ))}
//     </>
//   );
// }
