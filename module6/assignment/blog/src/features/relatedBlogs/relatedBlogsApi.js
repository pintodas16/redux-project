import axios from "../../utils/axios";

const getRelatedBlogs = async ({ id, tags }) => {
  let url = "";
  tags?.length > 0
    ? (url += tags.map((tag) => `tags_like=${tag}`).join("&") + `&id_ne=${id}`)
    : (url += `&id_ne=${id}`);
  // console.log(url);
  const response = await axios.get(`/blogs?${url}`);
  // console.log(response.data);
  return response.data;
};
export default getRelatedBlogs;
