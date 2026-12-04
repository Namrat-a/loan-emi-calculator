
import { useState } from 'react'
import './App.css'

function App() {
  const [loanAmount, setLoanAmount] = useState('')
  const [interestRate, setInterestRate] = useState('')
  const [loanTenure, setLoanTenure] = useState('')
  const [emi, setEmi] = useState(null)
  const [totalInterest, setTotalInterest] = useState(null)
  const [totalPayment, setTotalPayment] = useState(null)
  function calculateEMI() {
  const principal = Number(loanAmount)
  const annualRate = Number(interestRate)
  const months = Number(loanTenure) * 12

  if (principal <= 0 || annualRate < 0 || months <= 0) {
    alert('Please enter valid loan details')
    return
  }

  const monthlyRate = annualRate / 12 / 100
  let emi

  if (monthlyRate === 0) {
    emi = principal / months
  } else {
    emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1)
  }

  setEmi(emi)
  setTotalPayment(emi * months)
  setTotalInterest((emi * months) - principal)
}

  return (
    <div className="container">
      <h1>Loan EMI Calculator</h1>
      <p>Calculate your monthly loan EMI easily.</p>
      <div>
  <label>Loan Amount (₹)</label>
  <input
    type="number"
    placeholder="Enter loan amount"
    value={loanAmount}
    onChange={(e) => setLoanAmount(e.target.value)}
  />
</div><div>
  <label>Interest Rate (% per year)</label>
  <input
    type="number"
    placeholder="Enter interest rate"
    value={interestRate}
    onChange={(e) => setInterestRate(e.target.value)}
  />
</div><div>
  <label>Loan Tenure (Years)</label>
  <input
    type="number"
    placeholder="Enter loan tenure"
    value={loanTenure}
    onChange={(e) => setLoanTenure(e.target.value)}
  />
</div>
<button onClick={calculateEMI}>
  Calculate EMI
</button>

{emi !== null && (
  <div className="results">
    <div className="result-card highlight">
      <h3>Monthly EMI</h3>
      <h2>₹{emi.toFixed(2)}</h2>
    </div>

    <div className="result-card">
      <h3>Total Interest</h3>
      <h2>₹{totalInterest.toFixed(2)}</h2>
    </div>

    <div className="result-card">
      <h3>Total Payment</h3>
      <h2>₹{totalPayment.toFixed(2)}</h2>
    </div>
  </div>
)}

</div>
  )
}

export default App
