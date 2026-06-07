import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

function AdminDashboard() {

  const [data, setData] =
    useState({});
   const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };
  useEffect(() => {
    const fetchData = async () => {

      const token =
        localStorage.getItem(
          "token"
        );

      const res = await api.get(
        "/admin/dashboard",
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setData(res.data);
     
    };

    fetchData();

  }, []);

  return (
    <div className="container mt-5">

      <div className="d-flex justify-content-between align-items-center mb-4">
  <h2>Admin Dashboard</h2>

  <button
    className="btn btn-danger"
    onClick={logout}
  >
    Logout
  </button>
</div>

      <div className="row mt-4">

        <div className="col-md-4">
          <div className="card p-3">
            <h4>
              Users
            </h4>

            <h2>
              {data.totalUsers}
            </h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <h4>
              Stores
            </h4>

            <h2>
              {data.totalStores}
            </h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <h4>
              Ratings
            </h4>

            <h2>
              {data.totalRatings}
            </h2>
          </div>
        </div>
        <div className="mt-4">

  <Link
    to="/users"
    className="btn btn-primary"
  >
    View Users
  </Link>
 <Link
    to="/add-store"
    className="btn btn-success"
  >
    Add Store
  </Link>
</div>
    
      </div>

    </div>
  );
}

export default AdminDashboard;