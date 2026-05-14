import Form from "../Form/Form";
import SelectInput from "../Form/SelectInput";
import TextInput from "../Form/TextInput";
import { addJobAsync } from "../../features/job/jobSlice";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

function AddJobForm() {
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.job);
  const [jobTitle, setJobTitle] = useState("");
  const [jobType, setJobType] = useState("");
  const [salary, setSalary] = useState("");
  const [deadline, setDeadLine] = useState("");

  const jobDetails = {
    title: jobTitle,
    type: jobType,
    salary,
    deadline,
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(jobTitle, jobType, salary, deadline);
    dispatch(addJobAsync(jobDetails));
    // setJobTitle("");
    // setJobType("");
    // setSalary("");
    // setDeadLine("");
  };
  return (
    <Form onSubmit={handleSubmit}>
      <SelectInput
        title="JobTitle"
        onChange={(e) => setJobTitle(e.target.value)}
      >
        <option value={jobTitle} hidden>
          Select Job
        </option>
        <option value="Software Engineer">Software Engineer</option>
        <option value="Software Developer">Software Developer</option>
        <option value="Full Stack Developer">Full Stack Developer</option>
        <option value="MERN Stack Developer">MERN Stack Developer</option>
        <option value="DevOps Engineer">DevOps Engineer</option>
        <option value="QA Engineer">QA Engineer</option>
        <option value="Product Manager">Product Manager</option>
        <option value="Social Media Manager">Social Media Manager</option>
        <option value="Senior Executive">Senior Executive</option>
        <option value="Junior Executive">Junior Executive</option>
        <option value="Android App Developer">Android App Developer</option>
        <option value="IOS App Developer">IOS App Developer</option>
        <option value="Frontend Developer">Frontend Developer</option>
        <option value="Frontend Engineer">Frontend Engineer</option>
      </SelectInput>
      <SelectInput title="JobType" onChange={(e) => setJobType(e.target.value)}>
        <option value={jobType} hidden>
          Select Job Type
        </option>
        <option value="Full Time">Full Time</option>
        <option value="Internship">Internship</option>
        <option value="Remote">Remote</option>
      </SelectInput>
      <TextInput
        title="Salary"
        type="number"
        name="lwsJobSalary"
        id="lws-JobSalary"
        required
        className="!rounded-l-none !border-0"
        placeholder="20,00,000"
        onChange={(e) => setSalary(e.target.value)}
      />

      <TextInput
        title="Deadline"
        type="date"
        name="lwsJobDeadline"
        id="lws-JobDeadline"
        required
        onChange={(e) => setDeadLine(e.target.value)}
      />

      <div className="text-right">
        <button
          type="submit"
          id="lws-submit"
          className="cursor-pointer btn btn-primary w-fit"
          disabled={isLoading}
        >
          Add Job
        </button>
      </div>
    </Form>
  );
}
export default AddJobForm;
