import React, { useEffect, useState } from "react";
import axios from "axios";

export const AdminPage = ({ deleteResponse }) => {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchResponses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/responses");
      setResponses(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching responses:", error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/responses/${id}`);

      setResponses((prev) => prev.filter((r) => r.id !== id));
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  useEffect(() => {
    fetchResponses();
  }, []);

  return (
    <div className="form-container">
      <div className="custom-card">
        <h4 className="text-center mb-4">All Responses</h4>

        {loading ? (
          <p className="text-center">Loading...</p>
        ) : responses.length === 0 ? (
          <p className="text-muted text-center">No submissions yet</p>
        ) : (
          responses.map((r) => (
            <div key={r.id} className="question-card">
              <p>
                <b>Name:</b> {r.name}
              </p>
              <p>
                <b>Email:</b> {r.email}
              </p>
              <p>
                <b>Age:</b> {r.ageGroup}
              </p>
              <p>
                <b>Status:</b> {r.currentStatus}
              </p>
              <p>
                <b>Background:</b> {r.background}
              </p>

              {r.answers &&
                Object.entries(r.answers)
                  .filter(
                    ([key]) =>
                      ![
                        "name",
                        "email",
                        "ageGroup",
                        "currentStatus",
                        "background",
                      ].includes(key),
                  )
                  .map(([question, answer], index) => (
                    <p key={index} style={{ margin: "4px 0" }}>
                      <b>{question}</b> : {answer}
                    </p>
                  ))}

              <button
                className="btn btn-danger btn-sm mt-2"
                onClick={() => handleDelete(r.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
