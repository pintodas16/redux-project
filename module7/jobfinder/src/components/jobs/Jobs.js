import Job from "./Job";
import { useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchJobsAsync } from "../../features/job/jobSlice";
import { useEffect } from "react";

function Jobs() {
  const dispatch = useDispatch();
  const { isLoading, isError, error, jobs } = useSelector((state) => state.job);
  const { searchTerm, sortTerm } = useSelector((state) => state.filters);
  // console.log(sortTerm);

  useEffect(() => {
    dispatch(fetchJobsAsync());
  }, [dispatch]);
  const location = useLocation();
  let category = location.pathname.split("/").splice(-1).join("");
  // console.log(category);

  // decide which content to show
  let content = null;
  if (isLoading) content = <div>Loading ....</div>;
  if (!isLoading && isError) content = <div>{error}</div>;
  if (!isLoading && !isError && jobs?.length === 0)
    content = <div>No jobs found</div>;
  if (!isLoading && !isError && jobs.length > 0) {
    content = jobs
      .filter((job) => {
        if (category === "internship") {
          return job.type === "Internship";
        } else if (category === "fulltime") {
          return job.type === "Full Time";
        } else if (category === "remote") {
          return job.type === "Remote";
        }
        return true;
      })
      .filter((job) => {
        return job.title.toLowerCase().includes(searchTerm.toLowerCase());
      });
    // console.log(content);

    // sorting function

    // ascending sorting
    if (sortTerm === "ascending") {
      content = content.sort((a, b) => Number(a.salary) - Number(b.salary));
    } else if (sortTerm === "descending") {
      content = content.sort((a, b) => Number(b.salary) - Number(a.salary));
    }

    // console.log(content);

    content = content.map((job) => <Job key={job.id} job={job} />);
  }

  return <div className="jobs-list">{content}</div>;
}
export default Jobs;
