import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addBook } from "../redux/books/thunks/addBook";
import { updateBook } from "../redux/books/thunks/updateBook";
import { editBook } from "../redux/filter/actions";
import Form from "./Form/Form";
import Input from "./Form/Input";
function BookForm() {
  const dispatch = useDispatch();
  const { isEdit, data } = useSelector((state) => state.filter);
  console.log("form page");
  const [formData, setFormData] = useState({
    name: "",
    author: "",
    thumbnail: "",
    price: "",
    rating: "",
    featured: false,
  });
  useEffect(() => {
    if (isEdit && data) {
      const { id, name, author, thumbnail, price, rating, featured } = data;
      setFormData({
        name,
        author,
        thumbnail,
        price,
        rating,
        featured,
        id,
      });
    }
  }, [isEdit, data]);

  const resetForm = () => {
    setFormData({
      name: "",
      author: "",
      thumbnail: "",
      price: "",
      rating: "",
      featured: false,
    });
  };
  const handleInputChange = (e) => {
    const { type, value, name, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;
    setFormData({
      ...formData,
      [name]: newValue,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      dispatch(updateBook(formData));
      dispatch(editBook());
      resetForm();
    } else {
      dispatch(addBook(formData));
      resetForm();
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="book-form">
      <Input
        value={formData["name"]}
        onChange={handleInputChange}
        type="text"
        label="Book Name"
        name="name"
      />

      <Input
        value={formData["author"]}
        onChange={handleInputChange}
        type="text"
        label="author"
        name="author"
      />

      <Input
        value={formData["thumbnail"]}
        onChange={handleInputChange}
        type="text"
        label="image url"
        name="thumbnail"
      />

      <div className="grid grid-cols-2 gap-8 pb-4">
        <Input
          value={formData["price"]}
          onChange={handleInputChange}
          type="number"
          label="price"
          name="price"
        />

        <Input
          value={formData["rating"]}
          onChange={handleInputChange}
          type="number"
          label="Rating"
          name="rating"
          min="1"
          max="5"
        />
      </div>

      <div className="flex items-center">
        <input
          checked={formData.featured}
          // value={formData["featured"]}
          onChange={handleInputChange}
          id="input-Bookfeatured"
          type="checkbox"
          name="featured"
          className="w-4 h-4"
        />
        <label htmlFor="featured" className="ml-2 text-sm">
          {" "}
          This is a featured book{" "}
        </label>
      </div>

      <button type="submit" className="submit" id="submit">
        {isEdit ? "update book" : "Add Book"}
      </button>
    </Form>
  );
}

export default BookForm;
