import axios from "../../utils/axios";

export const getJobs = async () => {
  const response = await axios.get("/jobs");
  console.log(response.data);
  return response.data;
};
