// import investment from "./assets/investment";
import investment from "../assets/investment.png";
export default function Header() {
  return (
    <>
      <header id="header">
        <img src={investment} />
        <h1>Investment Calculator</h1>
      </header>
    </>
  );
}
