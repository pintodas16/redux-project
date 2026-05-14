import { updated } from "../action";
const updateBook = (data) => {
  console.log(data);
  //   const { id, name, author, thumbnail, price, rating, featured } = data;
  console.log(data.id);
  return async (dispatch) => {
    const response = await fetch(`http://localhost:9000/books/${data.id}`, {
      method: "PATCH",
      body: JSON.stringify({
        name: data.name,
        author: data.author,
        featured: data.featured,
        price: data.price,
        rating: data.rating,
        thumbnail: data.thumbnail,
        id: data.id,
      }),
      headers: { "Content-type": "application/json ; charset=UTF-8" },
    });
    const book = await response.json();
    console.log(book);
    dispatch(updated(book));
  };
};
export default updateBook;
