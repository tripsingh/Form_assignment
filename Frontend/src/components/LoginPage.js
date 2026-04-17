import React, { useState } from "react";
import axios from "axios";

export const LoginPage = () => {
  const [response, setResponse] = useState({});
  const [questions, setQuestions] = useState([]);
  const [mode, setMode] = useState("add");

  const handleChange = (key, value) => {
    setResponse({ ...response, [key]: value });
  };

  const [existingQuestions, setExistingQuestions] = useState([
    { text: "Do you have internship experience?", type: "Yes/No" },
    { text: "What is your graduation year?", type: "Number" },
    { text: "Why do you want to join a startup?", type: "Long Answer" },
    { text: "Which technologies do you know?", type: "Multiple Choice" },
  ]);
 
  const addQuestion = () => {
    setQuestions([
      ...questions,
      { text: "", type: "Short Answer", required: false },
    ]);
  };

  const updateQuestion = (index, key, value) => {
    const updated = [...questions];
    updated[index][key] = value;
    setQuestions(updated);
  };

  const deleteQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const duplicateQuestion = (index) => {
    setQuestions([...questions, { ...questions[index] }]);
  };

  const addExisting = (q) => {
    setQuestions([...questions, { ...q }]);
  };

  const renderField = (q, index) => {
    switch (q.type) {
      case "Short Answer":
        return (
          <input
            type="text"
            className="form-control"
            onChange={(e) => handleChange(q.text, e.target.value)}
          />
        );

      case "Long Answer":
        return (
          <textarea
            className="form-control"
            rows="3"
            onChange={(e) => handleChange(q.text, e.target.value)}
          />
        );

      case "Number":
        return (
          <input
            type="number"
            className="form-control"
            onChange={(e) => handleChange(q.text, e.target.value)}
          />
        );

      case "Yes/No":
        return (
          <div>
            <input
              type="radio"
              name={index}
              onChange={() => handleChange(q.text, "Yes")}
            />{" "}
            Yes
            <input
              type="radio"
              name={index}
              className="ms-3"
              onChange={() => handleChange(q.text, "No")}
            />{" "}
            No
          </div>
        );

      case "Multiple Choice":
        return (
          <div>
            <input
              type="checkbox"
              onChange={() => handleChange(q.text, "Yes")}
            />{" "}
            Yes
            <input
              type="checkbox"
              className="ms-3"
              onChange={() => handleChange(q.text, "No")}
            />{" "}
            No
          </div>
        );

      default:
        return null;
    }
  };

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:5000/api/responses", {
        name: response.name,
        email: response.email,
        ageGroup: response.ageGroup,
        currentStatus: response.currentStatus,
        background: response.background,
        answers: response,
        questions: questions,
      });

      const newQuestions = questions
        .map((q) => ({ text: q.text, type: q.type }))
        .filter(
          (q) => q.text && !existingQuestions.some((eq) => eq.text === q.text),
        );

      setExistingQuestions((prev) => [...prev, ...newQuestions]);

      alert("Response submitted successfully");
      setResponse({});
      setQuestions([]);
    } catch (error) {
      console.error(error);
      alert("Error submitting response");
    }
  };

  return (
    <div className="form-container">
      <div className="custom-card">
        <h4 className="mb-4 fw-semibold text-center">
          Skill & Learning Assessment Form
        </h4>

        <div className="mb-3">
          <label>Name</label>
          <input
            className="form-control"
            onChange={(e) => handleChange("name", e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label>Email</label>
          <input
            className="form-control"
            onChange={(e) => handleChange("email", e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label>Age Group</label>
          <select
            className="form-select"
            onChange={(e) => handleChange("ageGroup", e.target.value)}
          >
            <option value="">Select your age group</option>
            <option value="18-22">18–22</option>
            <option value="22-27">22–27</option>
            <option value="27-35">27–35</option>
            <option value="35+">35+</option>
          </select>
        </div>

        <div className="mb-3">
          <label>Current Status</label>
          <select
            className="form-select"
            onChange={(e) => handleChange("currentStatus", e.target.value)}
          >
            <option value="">Select your status</option>
            <option value="Student">Student</option>
            <option value="Working Professional">Working Professional</option>
            <option value="Freelancer">Freelancer</option>
            <option value="Job Seeker">Job Seeker</option>
          </select>
        </div>

        <div className="mb-3">
          <label>Academic Background</label>
          <select
            className="form-select"
            onChange={(e) => handleChange("background", e.target.value)}
          >
            <option value="">Select your background</option>
            <option value="Computer Science / IT">Computer Science/IT</option>
            <option value="Engineering">Engineering</option>
            <option value="Business / Management">Business</option>
            <option value="Design / Creative">Design</option>
          </select>
        </div>

        <hr className="my-4" />

        <div className="d-flex gap-2 mb-3">
          <button
            className="btn btn-soft-success"
            onClick={() => {
              setMode("add");
              addQuestion();
            }}
          >
            + Add Question
          </button>

          <button
            className="btn btn-outline-secondary"
            onClick={() => setMode("existing")}
          >
            Choose from existing
          </button>
        </div>
        
          {mode === "add" &&
          questions.map((q, index) => (
            <div key={index} className="border rounded p-3 mb-3">
              <div className="row">
                <div className="col-md-8">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your question"
                    value={q.text}
                    onChange={(e) =>
                      updateQuestion(index, "text", e.target.value)
                    }
                  />
                </div>

                <div className="col-md-4">
                  <select
                    className="form-select"
                    value={q.type}
                    onChange={(e) =>
                      updateQuestion(index, "type", e.target.value)
                    }
                  >
                    <option>Short Answer</option>
                    <option>Long Answer</option>
                    <option>Number</option>
                    <option>Yes/No</option>
                    <option>Multiple Choice</option>
                  </select>
                </div>
              </div>

              <div className="d-flex justify-content-between mt-3">

                <div>
                  <button
                    className="btn btn-sm btn-light text-danger"
                    onClick={() => deleteQuestion(index)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

        {mode === "existing" && (
          <div className="border rounded p-3 mb-4">
            <h6 className="mb-3">Choose from existing questions</h6>

            {existingQuestions.map((q, index) => (
              <div key={index} className="d-flex justify-content-between mb-2">
                <span>{q.text}</span>

                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => addExisting(q)}
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        )}

        <hr className="my-4" />

        <h5>Questions</h5>

        {questions.map((q, index) => (
          <div key={index} className="mb-3">
            <label>{q.text || "Untitled Question"}</label>
            {renderField(q, index)}
          </div>
        ))}

        <hr className="my-4" />

        <button className="btn btn-soft-primary w-100" onClick={handleSubmit}>
          Submit Response
        </button>
      </div>
    </div>
  );
};
