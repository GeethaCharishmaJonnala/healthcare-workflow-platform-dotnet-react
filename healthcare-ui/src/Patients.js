import { useEffect, useState } from "react";
import API_BASE from "./api";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");
  const [condition, setCondition] = useState("");
  const [editId, setEditId] = useState(null);

  // GET
  const load = () => {
    fetch(API_BASE)
      .then(res => res.json())
      .then(setPatients);
  };

  useEffect(() => {
    load();
  }, []);

  // CREATE
  const add = () => {
    fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, condition })
    }).then(() => {
      setName("");
      setCondition("");
      load();
    });
  };

  // DELETE
  const remove = (id) => {
    fetch(`${API_BASE}/${id}`, {
      method: "DELETE"
    }).then(load);
  };

  // EDIT START
  const startEdit = (p) => {
    setEditId(p.id);
    setName(p.name);
    setCondition(p.condition);
  };

  // UPDATE
  const update = () => {
    fetch(`${API_BASE}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editId, name, condition })
    }).then(() => {
      setEditId(null);
      setName("");
      setCondition("");
      load();
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Patients CRUD</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        placeholder="Condition"
        value={condition}
        onChange={e => setCondition(e.target.value)}
      />

      {editId ? (
        <button onClick={update}>Update</button>
      ) : (
        <button onClick={add}>Add Patient</button>
      )}

      <hr />

      {patients.map(p => (
        <div key={p.id} style={{ marginBottom: 10 }}>
          <b>{p.name}</b> - {p.condition}

          <button onClick={() => startEdit(p)} style={{ marginLeft: 10 }}>
            Edit
          </button>

          <button onClick={() => remove(p.id)} style={{ marginLeft: 10 }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Patients;