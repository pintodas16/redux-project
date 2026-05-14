import Transaction from "./Transaction";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchAllTransactions } from "../../features/transaction/transactionSlice";
function Transactions() {
  const dispatch = useDispatch();
  const { transactions, isLoading, isError } = useSelector(
    (state) => state.transaction
  );

  useEffect(() => {
    dispatch(fetchAllTransactions());
  }, [dispatch]);

  // deicde what to render
  let content = null;
  if (isLoading) content = <p>Transaction is Loading .....</p>;
  if (!isLoading && isError)
    content = <p className="error"> There was an error occoured </p>;
  if (!isLoading && !isError && transactions.length === 0)
    content = <p> No transaction found !</p>;
  if (!isLoading && !isError && transactions.length > 0) {
    content = transactions.map((transaction) => (
      <Transaction key={transaction.id} transaction={transaction} />
    ));
  }

  return (
    <>
      <p className="second_heading">Your Transaction:</p>
      <div className="conatiner_of_list_of_transactions">
        <ul>{content}</ul>
      </div>
    </>
  );
}
export default Transactions;
