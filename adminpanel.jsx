import { useEffect, useState } from "react";
import axios from "axios";
export default function AdminPanel() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("/api/admin/users").then((res) => setUsers(res.data));
  }, []);

  const changeRole = async (id, role) => {
    await axios.put(`/api/admin/users/${id}/role`, { role });
  };

  return (
    <div>
      {users.map((u) => (
        <div key={u._id}>
          {u.name} - {u.role}
          <select onChange={(e) => changeRole(u._id, e.target.value)}>
            <option value="user">User</option>
            <option value="agent">Agent</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      ))}
    </div>
  );
}
