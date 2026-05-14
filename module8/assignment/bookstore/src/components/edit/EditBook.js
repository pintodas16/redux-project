import { useSelector } from "react-redux";
import EditForm from "./EditForm";
function EditBook() {
  const { book } = useSelector((state) => state.filter);

  return (
    <div className="p-8 overflow-hidden bg-white shadow-cardShadow rounded-md max-w-xl mx-auto">
      <h4 className="mb-8 text-xl font-bold text-center">Edit Book</h4>
      <EditForm book={book} />
    </div>
  );
}
export default EditBook;
