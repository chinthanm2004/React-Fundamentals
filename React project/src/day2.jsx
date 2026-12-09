import { useState } from "react";
import { createRoot } from "react-dom/client";

const sampleUsers = [
  { id: 1, name: "Ramesh" },
  { id: 2, name: "Ram" },
  { id: 3, name: "Laxman" },
];

function Day2() {
  const [user, setUser] = useState("");//input value given to add
  const [userList, setUserList] = useState(sampleUsers);//the list of users

  function addUser(e) {
    e.preventDefault();
    if (user.trim() === "") {
      return;
    }

    setUserList([...userList, { id: Date.now(), name: user.trim() }]);
    setUser("");
  }

  function deleteUser(id) {
    setUserList((prev) => prev.filter((item) => item.id !== id));
  }

  function editUser(id) {
    const currentUser = userList.find((item) => item.id === id);
    if (!currentUser) return;

    const newName = prompt("Edit user name", currentUser.name);

    if (newName !== null && newName.trim() !== "") {
      setUserList((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, name: newName.trim() } : item
        )
      );
    }
  }

  return (
    <div>
      <form onSubmit={addUser}>
        <input
          value={user}
          onChange={(e) => setUser(e.target.value)}
          placeholder="Enter the user"
        />

        <button type="submit">Add</button>
      </form>

      <h2>Users</h2>

      <ul>
        {userList.map((item) => (
          <li key={item.id}>
            <span>{item.name} </span>
            <button type="button" onClick={() => editUser(item.id)}>
              Edit
            </button>
            <button type="button" onClick={() => deleteUser(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}