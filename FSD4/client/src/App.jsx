import { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:3000/api';

export default function App() {
  const [count, setCount] = useState(0);
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiMessage, setApiMessage] = useState('');

  // Fetch hello message
  useEffect(() => {
    axios.get(`${API_BASE}/hello`)
      .then(res => setApiMessage(res.data.message))
      .catch(() => setApiMessage('API not working'));
  }, []);

  // Load tasks
  const loadTasks = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/tasks`);
      setTasks(res.data);
    } catch (err) {
      alert('Error loading tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Add task
  const addTask = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const res = await axios.post(`${API_BASE}/tasks`, {
      title: newTitle
    });

    setTasks([...tasks, res.data]);
    setNewTitle('');
  };

  // Toggle task
  const toggleTask = async (id) => {
    const res = await axios.patch(`${API_BASE}/tasks/${id}/toggle`);
    setTasks(tasks.map(t => t.id === id ? res.data : t));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>React + Express Lab</h1>
      <p>{apiMessage}</p>

      {/* Counter */}
      <h2>Counter</h2>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>

      {/* Tasks */}
      <h2>Tasks</h2>

      <form onSubmit={addTask}>
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Enter task"
        />
        <button>Add</button>
      </form>

      <button onClick={loadTasks}>
        {loading ? 'Loading...' : 'Reload'}
      </button>

      <ul>
        {tasks.map(t => (
          <li key={t.id}>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggleTask(t.id)}
            />
            {t.title}
          </li>
        ))}
      </ul>
    </div>
  );
}