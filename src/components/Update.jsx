import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const Update = () => {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `https://69fae77488a7af0ecca7e85e.mockapi.io/crud/${id}`,
        );
        setName(res.data.name);
        setEmail(res.data.email);
      } catch (err) {
        console.log(err);
        alert("Data load nahi ho paya. Please try again.");
      }
    };
    fetchData();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      alert("Please enter both Name and Email!");
      return;
    }
    try {
      await axios.put(
        `https://69fae77488a7af0ecca7e85e.mockapi.io/crud/${id}`,
        {
          name: name,
          email: email,
        },
      );
      alert("Data Updated Successfully");
      navigate("/read");
    } catch (err) {
      console.log(err);
      alert("Update nahi ho paya. Please try again.");
    }
  };

  return (
    <>
      {/* Top Heading */}
      <div className="d-flex justify-content-between m-2">
        <h2>Update</h2>

        {/* Button to navigate back to the Read page */}
        <Link to="/read">
          <button className="btn btn-secondary">Back</button>
        </Link>
      </div>

      <form
        onSubmit={handleUpdate}
        className="mx-auto"
        style={{ maxWidth: "750px" }}
      >
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Update
        </button>
      </form>
    </>
  );
};

export default Update;
