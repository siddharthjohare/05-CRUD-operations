import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const Update = () => {
  const { id } = useParams(); // URL se id: /update/:id
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  // Page khulte hi us id ka record API se laao (localStorage ki zaroorat nahi)
  useEffect(() => {
    async function getUser() {
      try {
        const res = await axios.get(
          `https://69fae77488a7af0ecca7e85e.mockapi.io/crud/${id}`,
        );
        setName(res.data.name);
        setEmail(res.data.email);
      } catch (err) {
        console.log(err);
        alert("User data load nahi ho paya.");
      }
    }
    getUser();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `https://69fae77488a7af0ecca7e85e.mockapi.io/crud/${id}`,
        { name: name, email: email },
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
      <h2>Update</h2>

      <form onSubmit={handleUpdate}>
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

        <button type="submit" className="btn btn-primary mx-2">
          Update
        </button>
        <Link to="/">
          <button type="button" className="btn btn-secondary mx-3">
            Back
          </button>
        </Link>
      </form>
    </>
  );
};

export default Update;
