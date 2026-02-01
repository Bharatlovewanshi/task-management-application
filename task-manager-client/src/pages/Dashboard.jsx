import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import TaskCard from "../components/TaskCard";

import { useAuth } from "../hooks/useAuth";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask as deleteTaskService,
} from "../services/taskServices";

export default function Dashboard() {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "pending",
    dueDate: "",
  });

  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks(token);
      setTasks(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (editingTask) {
        await updateTask(editingTask._id, formData, token);
        setEditingTask(null);
      } else {
        await createTask(formData, token);
      }

      setFormData({
        title: "",
        description: "",
        status: "pending",
        dueDate: "",
      });

      fetchTasks();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTaskService(id, token);
      fetchTasks();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleUpdateTask = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description,
      status: task.status,
      dueDate: task.dueDate.slice(0, 16),
    });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Task Dashboard</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 rounded-xl shadow mb-6 grid gap-4 md:grid-cols-4"
        > 
          {/**Title */}
          <input
            type="text"
            placeholder="Title"
            required
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="border p-2 rounded"
          />
          {/**Description */}
          <input
            type="text"
            placeholder="Description"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="border p-2 rounded"
          />

          {/**Date and time */}
          <input
            type="datetime-local"
            required
            value={formData.dueDate}
            onChange={(e) =>
              setFormData({ ...formData, dueDate: e.target.value })
            }
            className="border p-2 rounded"
          />
          
          {/**Add and Update Task */}
          <button className="bg-blue-600 text-white rounded-lg">
            {editingTask ? "Update Task" : "Add Task"}
          </button>
        </form>

        {error && (
          <p className="text-red-600 mb-4 bg-red-100 p-2 rounded">
            {error}
          </p>
        )}

        {/**Show All Available Task */}
        {loading ? (
          <Loader text="Loading tasks..." />
        ) : (
          <div className="grid gap-4">
            {tasks.length === 0 ? (
              <p className="text-gray-600">No tasks found.</p>
            ) : (
              tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onDelete={handleDeleteTask}
                  onUpdate={handleUpdateTask}
                />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
