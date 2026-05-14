import axios from "../../utlis/axios";
const getRelatedVideos = async ({ id, tags }) => {
  //   console.log(tags);
  const limit = 5;
  const url =
    tags.length > 0
      ? tags.map((tag) => `tags_like=${tag}`).join("&&") +
        `&id_ne=${id}&&_limit=${limit}`
      : `id_ne=${id}&&_limit=${limit}`;

  const response = await axios.get(`/videos?${url}`);
  //   console.log(response.data);
  return response.data;
};
export default getRelatedVideos;
