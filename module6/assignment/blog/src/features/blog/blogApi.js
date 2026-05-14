import axios from "../../utils/axios";

const getBlog = async (id) => {
  const response = await axios.get(`/blogs/${id}`);
  return response.data;
};
// update likes to our database
export const editBlogLikes = async (id, countLike) => {
  let response = await axios.patch(`/blogs/${id}`, {
    likes: countLike + 1,
  });
  // console.log(response.data);
  return response.data;
};
//update isSaved in database
export const editBlogStatus = async (id, status) => {
  // console.log(id, status);
  const response = await axios.patch(`/blogs/${id}`, {
    isSaved: !status,
  });
  // console.log(response.data);
  return response.data;
};

export default getBlog;
