import editImg from "../../assets/images/edit.svg";
import deleteImg from "../../assets/images/delete.svg";
import {
  editActive,
  removeTransaction,
} from "../../features/transaction/transactionSlice";
import { useDispatch } from "react-redux";

function Transaction({ transaction }) {
  const dispatch = useDispatch();
  const handleEdit = () => {
    dispatch(editActive(transaction));
  };

  const handleDelete = () => {
    dispatch(removeTransaction(id));
  };
  const { id, name, amount, type } = transaction || {};

  return (
    <li className={`transaction ${type}`}>
      <p>{name}</p>
      <div className="right">
        <p>৳ {amount}</p>
        <button className="link" onClick={handleEdit}>
          <img className="icon" src={editImg} alt="edit" />
        </button>
        <button className="link" onClick={handleDelete}>
          <img className="icon" src={deleteImg} alt="delete" />
        </button>
      </div>
    </li>
  );
}
export default Transaction;
