import Form from "../Form/Form";
import SelectInput from "../Form/SelectInput";
import TextInput from "../Form/TextInput";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { updateJobAsync } from "../../features/job/jobSlice";
import { useNavigate } from "react-router-dom";

function EditJobForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { editJob } = useSelector((state) => state.job);
  const { id, title, type, salary, deadline } = editJob;
  const [editJobTitle, setEditJobTitle] = useState(title);
  const [editJobType, setEditJobType] = useState(type);
  const [editSalary, setEditSalary] = useState(salary);
  const [editDeadLine, setEditDeadLine] = useState(deadline);

  const jobDetails = {
    title: editJobTitle,
    type: editJobType,
    salary: editSalary,
    deadline: editDeadLine,
  };
  const handleEdit = (e) => {
    console.log(jobDetails);
    e.preventDefault();
    dispatch(updateJobAsync({ id, jobDetails }));
    navigate("/");
  };
  return (
    <Form onSubmit={handleEdit}>
      <SelectInput
        title="JobTitle"
        onChange={(e) => setEditJobTitle(e.target.value)}
        value={editJobTitle}
      >
        <option value="" hidden>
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
      <SelectInput
        title="JobType"
        onChange={(e) => setEditJobType(e.target.value)}
        value={editJobType}
      >
        <option value="" hidden>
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
        value={editSalary}
        onChange={(e) => setEditSalary(e.target.value)}
      />
      <TextInput
        title="Deadline"
        type="date"
        name="lwsJobDeadline"
        id="lws-JobDeadline"
        value={editDeadLine}
        // defaultValue={editDeadLine}
        onChange={(e) => setEditDeadLine(e.target.value)}
        required
      />

      <div className="text-right">
        <button
          type="submit"
          id="lws-submit"
          className="cursor-pointer btn btn-primary w-fit"
        >
          Edit
        </button>
      </div>
    </Form>
  );
}
export default EditJobForm;
