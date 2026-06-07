import { useEffect, useState } from "react";
import api from "../services/api";

function OwnerDashboard() {
const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };
  const [data, setData] =
    useState(null);

  useEffect(() => {

    const loadData =
      async () => {

        const token =
          localStorage.getItem(
            "token"
          );

        const res =
          await api.get(
            "/owner/dashboard",
            {
              headers: {
                Authorization:
                  token,
              },
            }
          );

        setData(
          res.data
        );
      };

    loadData();

  }, []);

  if (!data)
    return <p>Loading...</p>;

  return (
    <div className="container mt-5">

      <div className="d-flex justify-content-between align-items-center mb-4">
  <h2>Owner Dashboard</h2>

  <button
    className="btn btn-danger"
    onClick={logout}
  >
    Logout
  </button>
</div>

      <h4>
  Store:
  {data.storeName}
</h4>

      <h4>
  Average Rating:
  {Number(data.averageRating).toFixed(1)}
</h4>

      <table className="table mt-4">

        <thead>

          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Rating</th>
          </tr>

        </thead>

        <tbody>

          {data.users?.map(
            (user, index) => (
              <tr
                key={index}
              >
                <td>
                  {user.name}
                </td>

                <td>
                  {user.email}
                </td>

                <td>
                  {user.rating}
                </td>
              </tr>
            )
          )}

        </tbody>

      </table>

    </div>
  );
}

export default OwnerDashboard;