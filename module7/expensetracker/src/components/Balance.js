import { useSelector } from "react-redux";
function Balance() {
  const { transactions } = useSelector((state) => state.transaction);
  const incomeAmount = (transactions) => {
    let totalAmount = 0;
    transactions.forEach((transaction) => {
      const { type, amount } = transaction;
      if (type === "income") {
        totalAmount += amount;
      } else {
        totalAmount -= amount;
      }
    });
    return totalAmount;
  };
  return (
    <div className="top_card">
      <p>Your Current Balance</p>
      <h3>
        <span>৳</span>
        {transactions?.length > 0 ? (
          <span>{incomeAmount(transactions)}</span>
        ) : (
          0
        )}
      </h3>
    </div>
  );
}
export default Balance;
