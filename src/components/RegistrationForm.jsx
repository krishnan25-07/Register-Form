import { useState } from "react";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    gender: "",
    agree: false,
  });

  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.course ||
      !formData.gender
    ) {
      setError("Please fill all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      setError("Please enter a valid email.");
      return;
    }

    if (formData.phone.length !== 10) {
      setError("Phone number must be 10 digits.");
      return;
    }

    if (!formData.agree) {
      setError("Please accept the terms and conditions.");
      return;
    }

    setStudents([...students, formData]);

    setSuccess("Student Registered Successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      course: "",
      gender: "",
      agree: false,
    });
  };

  return (
    <div className="container">
      <h1>. Student Registration Form</h1>

      <form className="registration-form" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <label>Phone Number</label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />

        <label>Course</label>
        <input
          type="text"
          name="course"
          value={formData.course}
          onChange={handleChange}
        />

        <label>Gender</label>

        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={handleChange}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === "Female"}
              onChange={handleChange}
            />
            Female
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Other"
              checked={formData.gender === "Other"}
              onChange={handleChange}
            />
            Other
          </label>
        </div>

        <label className="checkbox">
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
          />
          Agree to Terms and Conditions
        </label>

        <button type="submit">Register</button>
      </form>

      {error && <p className="error">{error}</p>}

      {success && <p className="success">{success}</p>}

      <div className="student-list">
        <h2>. Registered Students</h2>

        {students.map((student, index) => (
          <div className="student-card" key={index}>
            <ul>
              <li>
                 <h3>{student.name}</h3>

                 <p>Email: {student.email}</p>
                 <p>Phone: {student.phone}</p>
                 <p>Course: {student.course}</p>
                 <p>Gender: {student.gender}</p>
              </li>
            </ul>
            
          </div>
        ))}
      </div>
    </div>
  );
}

export default RegistrationForm;