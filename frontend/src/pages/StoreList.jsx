import { useEffect, useState } from "react";
import api from "../services/api";

function StoreList() {
 const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };
  const [stores, setStores] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const loadStores =
    async (value = "") => {

      const res = await api.get(
        `/stores?search=${value}`
      );

      setStores(res.data);
    };

  useEffect(() => {
    loadStores();
  }, []);

  const submitRating =
    async (storeId, rating) => {

      const token =
        localStorage.getItem(
          "token"
        );

      await api.post(
        "/ratings",
        {
          store_id: storeId,
          rating,
        },
        {
          headers: {
            Authorization:
              token,
          },
        }
      );

      alert(
  "Rating Submitted"
);

loadStores(search);
    };

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between align-items-center mb-3">
  <h2>Store List</h2>

  <button
    className="btn btn-danger"
    onClick={logout}
  >
    Logout
  </button>
</div>

      <input
        className="form-control mb-4"
        placeholder="Search Store"
        value={search}
        onChange={(e) => {
          setSearch(
            e.target.value
          );
          loadStores(
            e.target.value
          );
        }}
      />

      {stores.map((store) => (

        <div
          key={store.id}
          className="card p-3 mb-3"
        >

          <h4>
            {store.name}
          </h4>

          <p>
  {store.address}
</p>

<h6>
  Average Rating:
  {Number(
    store.average_rating || 0
  ).toFixed(1)}
</h6>

          <select
            className="form-select"
            onChange={(e) =>
              submitRating(
                store.id,
                e.target.value
              )
            }
          >
            <option>
              Rate Store
            </option>

            <option value="1">
              1
            </option>

            <option value="2">
              2
            </option>

            <option value="3">
              3
            </option>

            <option value="4">
              4
            </option>

            <option value="5">
              5
            </option>

          </select>

        </div>

      ))}

    </div>
  );
}

export default StoreList;