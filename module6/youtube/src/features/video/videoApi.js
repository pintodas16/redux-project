import axios from "../../utlis/axios";
const getVideo = async (id) => {
  const response = await axios.get(`/videos/${id}`);
  return response.data;
};
export default getVideo;
