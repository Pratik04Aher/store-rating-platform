import { useState } from "react";
import api from "../services/api";

function AddStore() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [ownerId, setOwnerId] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const token =
        localStorage.getItem("token");

      await api.post(
        "/admin/store",
        {
          name,
          email,
          address,
          owner_id: ownerId
        },
        {
          headers: {
            Authorization: token
          }
        }
      );

      alert("Store Added");

      setName("");
      setEmail("");
      setAddress("");
      setOwnerId("");

    } catch (err) {
      console.log(err);
      alert("Error Adding Store");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Add Store</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          placeholder="Store Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          className="form-control mb-3"
          placeholder="Store Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          className="form-control mb-3"
          placeholder="Address"
          value={address}
          onChange={(e) =>
            setAddress(e.target.value)
          }
        />

        <input
          className="form-control mb-3"
          placeholder="Owner ID"
          value={ownerId}
          onChange={(e) =>
            setOwnerId(e.target.value)
          }
        />

        <button className="btn btn-success">
          Add Store
        </button>

      </form>

    </div>
  );
}

export default AddStore;