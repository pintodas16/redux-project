import axios from "../../utils/axios";

const getBlogs = async (sort) => {
  // console.log(sort);
  let sortUrl = "";
  if (sort === "newest") {
    sortUrl = `_sort=createdAt&_order=desc`;
  } else if (sort === "most_liked") {
    sortUrl = `_sort=likes&_order=desc`;
  } else if (sort === "") {
    sortUrl = "";
  }
  const response = await axios.get(`/blogs?${sortUrl}`);
  // console.log(response.data);
  return response.data;
};
export default getBlogs;
