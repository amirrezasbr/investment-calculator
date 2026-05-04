import investment from "../assets/investment.png";
export default function Header() {
  return (
    <header id="header">
      <img src={investment} alt="logo showing a bag of money" />
      <h1>Investment Calculator</h1>
    </header>
  );
}
