import axios from "../../utils/axios";

export const getJobs = async () => {
  const response = await axios.get("/jobs");
  // console.log(response.data);
  return response.data;
};
export const addJob = async (jobDetails) => {
  const response = await axios.post("/jobs", jobDetails);
  // console.log(response.data);
  return response.data;
};

export const updateJob = async (id, jobDetails) => {
  const response = await axios.patch(`/jobs/${id}`, jobDetails);
  // console.log(response.data);
  return response.data;
};

export const deleteJob = async (id) => {
  const response = await axios.delete(`/jobs/${id}`);
  return response.data;
};
