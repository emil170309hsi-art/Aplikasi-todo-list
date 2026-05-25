import { useState } from "react";
import './index.css'

function App() {
  // state untuk input
  const [input, setInput] = useState("");

  // state untuk daftar tugas
  const [tasks, setTasks] = useState([]);

  // tambah tugas
  function addTask() {
    if (input.trim() === "") return;

    setTasks([...tasks, input]);
    setInput("");
  }

  // hapus tugas
  function deleteTask(index) {
    const newTasks = tasks.filter((task, i) => i !== index);

    setTasks(newTasks);
  }

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Masukkan tugas..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={addTask}>
          Tambah
        </button>
      </div>

      <div className="task-list">
        {tasks.map((task, index) => (
          <div className="task-card" key={index}>
            <p>{task}</p>

            <button
              className="delete-btn"
              onClick={() => deleteTask(index)}
            >
              Hapus
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;