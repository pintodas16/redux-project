import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TextInput from "../ui/TextInput";
import { useAddBookMutation } from "../../features/api/apiSlice";
function Form() {
  const navigate = useNavigate();
  const [addBook, { isLoading, isError, isSuccess }] = useAddBookMutation();
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [price, setPrice] = useState("");
  const [rating, setRating] = useState("");
  const [featured, setFeatured] = useState(false);

  const resetForm = () => {
    setName("");
    setAuthor("");
    setThumbnail("");
    setPrice("");
    setRating("");
    setFeatured(false);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(name, author, thumbnail, price, rating, featured);
    addBook({
      name,
      author,
      thumbnail,
      price,
      rating,
      featured,
    });
    resetForm();
  };
  useEffect(() => {
    if (isSuccess) {
      navigate("/");
    }
  }, [navigate, isSuccess]);
  return (
    <form class="book-form" onSubmit={handleSubmit}>
      <TextInput
        type="text"
        label="bookName"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <TextInput
        type="text"
        label="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <TextInput
        type="text"
        label="thumbnail"
        value={thumbnail}
        onChange={(e) => setThumbnail(e.target.value)}
      />

      <div class="grid grid-cols-2 gap-8 pb-4">
        <TextInput
          type="number"
          label="price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <TextInput
          type="number"
          label="rating"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />
      </div>

      <div class="flex items-center">
        <input
          id="lws-featured"
          type="checkbox"
          name="featured"
          class="w-4 h-4"
          value={featured}
          onChange={(e) => setFeatured(!featured)}
        />
        <label for="lws-featured" class="ml-2 text-sm">
          {" "}
          This is a featured book{" "}
        </label>
      </div>

      <button disabled={isLoading} type="submit" class="submit" id="lws-submit">
        Add Book
      </button>
      {isError && <div>There was an error adding book!</div>}
    </form>
  );
}
export default Form;
