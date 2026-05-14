import { useEditBookMutation } from "../../features/api/apiSlice";
import TextInput from "../ui/TextInput";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
function EditForm({ book }) {
  const navigate = useNavigate();
  const { bookId } = useParams();
  const [editBook, { data, isLoading, isError, isSuccess }] =
    useEditBookMutation();
  const {
    name: initialName,
    author: initialAuthor,
    thumbnail: initialThumbnail,
    price: initialPrice,
    rating: initialRating,
    featured: initialFeatured,
  } = book;

  const [name, setName] = useState(initialName);
  const [author, setAuthor] = useState(initialAuthor);
  const [thumbnail, setThumbnail] = useState(initialThumbnail);
  const [price, setPrice] = useState(initialPrice);
  const [rating, setRating] = useState(initialRating);
  const [featured, setFeatured] = useState(initialFeatured);

  const handleSubmit = (e) => {
    e.preventDefault();

    editBook({
      id: bookId,
      data: {
        name,
        author,
        thumbnail,
        price,
        rating,
        featured,
      },
    });
    console.log(name, author, thumbnail, price, rating, featured);
  };
  useEffect(() => {
    console.log(data);
    if (isSuccess) {
      navigate("/");
    }
  }, [isSuccess, navigate, data]);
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
        label="author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <TextInput
        type="text"
        label="thumbnail"
        value={thumbnail}
        onChange={(e) => setThumbnail(e.target.value)}
      />

      <div className="grid grid-cols-2 gap-8 pb-4">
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

      <div className="flex items-center">
        <input
          id="lws-featured"
          type="checkbox"
          name="featured"
          className="w-4 h-4"
          checked={featured}
          value={featured}
          onChange={(e) => setFeatured(!featured)}
        />
        <label for="lws-featured" className="ml-2 text-sm">
          {" "}
          This is a featured book{" "}
        </label>
      </div>

      <button
        disabled={isLoading}
        type="submit"
        className="submit"
        id="lws-submit"
      >
        Edit Book
      </button>
      {!isLoading && isError && <div>There was an error editing book!</div>}
    </form>
  );
}
export default EditForm;
