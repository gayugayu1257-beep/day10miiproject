import { useState } from "react";
import "../miniProjects.css";

function ToggleApiData() {
  const [users, setUsers] = useState([]);
  const [show, setShow] = useState(false);

  const handleToggle = () => {
    if (!show) {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => setUsers(data));
    }
    setShow(!show);
  };

  return (
    <div>
      <h2>Toggle API Data</h2>
      <button onClick={handleToggle}>
        {show ? "Hide Users" : "Show Users"}
      </button>

      {show && (
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ToggleApiData;
