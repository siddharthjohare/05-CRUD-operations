import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Read = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getData() {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(
        "https://69fae77488a7af0ecca7e85e.mockapi.io/crud",
      );
      setData(res.data);
    } catch (err) {
      console.log(err);
      setError("Data load nahi ho paya. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      await axios.delete(
        `https://69fae77488a7af0ecca7e85e.mockapi.io/crud/${id}`,
      );
      getData(); // delete ke baad list refresh
    } catch (err) {
      console.log(err);
      alert("Delete nahi ho paya. Please try again.");
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <div>
        <h2 className="m-2">Read Operation</h2>

        {/* Error Message */}
        {error && (
          <div className="alert alert-danger m-2" role="alert">
            {error}
          </div>
        )}

        {/* Loading Spinner */}
        {loading ? (
          <div className="d-flex justify-content-center align-items-center my-4 text-warning">
            <div className="spinner-border me-2" role="status"></div>
            <strong>Loading data...</strong>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Edit</th>
                <th scope="col">Delete</th>
              </tr>
            </thead>

            <tbody>
              {data.map((eachData, index) => {
                return (
                  <tr key={eachData.id}>
                    <th scope="row">{index + 1}</th>
                    <td>{eachData.name}</td>
                    <td>{eachData.email}</td>
                    <td>
                      <Link to={`/update/${eachData.id}`}>
                        <button className="btn btn-primary">Edit</button>
                      </Link>
                    </td>
                    <td>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(eachData.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        {/* Back aur Create Buttons neeche Right side me */}
        <div className="d-flex justify-content-end gap-2 m-2">
          <Link to="/">
            <button className="btn btn-outline-secondary">Back</button>
          </Link>
          <Link to="/">
            <button className="btn btn-secondary">Create</button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Read;
