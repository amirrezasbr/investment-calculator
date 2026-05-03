import { formatter } from "../util/investment";
export default function Table({ tableData }) {
  //   console.log(tableData);
  return (
    <>
      {tableData.map((tableItem) => (
        <table id="result">
          <thead>
            <tr>
              <th>year</th>
              <th>interest</th>
              <th>valueEndOfYear</th>
              <th>annualInvestment</th>
            </tr>
          </thead>
          <tbody key={tableItem.year}>
            <tr>
              <td>{tableItem.year}</td>
              <td>{formatter.format(tableItem.interest)}</td>
              <td>{formatter.format(tableItem.valueEndOfYear)}</td>
              <td>{formatter.format(tableItem.annualInvestment)}</td>
            </tr>
          </tbody>
        </table>
      ))}
    </>
  );
}
