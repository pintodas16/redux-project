import axios from "../../utlis/axios";
const getVideos = async (tags, searchTerm) => {
  let queryString = "";

  if (tags.length > 0) {
    queryString += tags.map((tag) => `tags_like=${tag}`).join("&");
  }
  if (searchTerm !== "") {
    queryString += `&q=${searchTerm}`;
  }
  const response = await axios.get(`/videos/?${queryString}`);
  console.log(response.data);
  return response.data;
};
export default getVideos;
