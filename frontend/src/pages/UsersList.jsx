import { useEffect, useState } from "react";
import api from "../services/api";

function UsersList() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    const loadUsers = async () => {

      const token =
        localStorage.getItem("token");

      const res = await api.get(
        "/admin/users",
        {
          headers: {
            Authorization: token
          }
        }
      );

      setUsers(res.data);
    };

    loadUsers();

  }, []);

  return (
    <div className="container mt-5">

      <h2>Users List</h2>

      <table className="table table-bordered">

        <thead>

          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>

        </thead>

        <tbody>

          {users.map((user) => (

            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default UsersList;