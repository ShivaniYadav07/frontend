"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import api from "../../components/lib/api";
import { clearTokens } from "../../components/lib/auth";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

interface Task {
  id: number;
  title: string;
  description?: string;
  status: "pending" | "done";
  userId: number;
  tags?: string[]; // new
  createdAt: string;
  updatedAt: string;
}

export default function TasksPage() {

  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [tagFilter, setTagFilter] = useState("");

  // NEW — track active page from sidebar
  const [activePage, setActivePage] = useState("Tasks");

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('isLoggedIn')) {
      router.push('/login');
    }
  }, [router]);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/tasks", {
        params: { q: search, status: filter, tag: tagFilter },
      });
      setTasks(res.data.tasks || []);
    } catch (e) {
      console.error("Failed to load tasks:", e);
      setTasks([]);
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [search, filter]);

  useEffect(() => {
    if (localStorage.getItem('isLoggedIn')) loadTasks();
  }, [loadTasks]);

  const addTask = async () => {
    if (!title.trim()) return;
    setCreating(true);
    try {
      await api.post("/api/tasks", { title, description });
      setTitle("");
      setDescription("");
      loadTasks();
      toast.success('Task added!');
    } catch (e) {
      console.error("Failed to add task:", e);
      toast.error('Failed to add task');
    } finally {
      setCreating(false);
    }
  };

  const toggleTask = async (id: number) => {
    try {
      await api.post(`/api/tasks/${id}/toggle`);
      loadTasks();
      toast.success('Task status toggled!');
    } catch (e) {
      console.error("Failed to toggle task:", e);
      toast.error('Failed to toggle task');
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await api.delete(`/api/tasks/${id}`);
      loadTasks();
      toast.success('Task deleted!');
    } catch (e) {
      console.error("Failed to delete task:", e);
      toast.error('Failed to delete task');
    }
  };

  const editTask = async () => {
    if (!editingTask || !editingTask.title.trim()) return;  // Null check
    try {
      await api.patch(`/api/tasks/${editingTask.id}`, {
        title: editingTask.title,
        description: editingTask.description,
      });
      setEditingTask(null);
      loadTasks();
      toast.success('Task updated!');
    } catch (e) {
      console.error("Failed to edit task:", e);
      toast.error('Failed to update task');
    }
  };
  const logout = async () => {
    await clearTokens();
    router.push("/login");
  };



  // Render Different Pages
  const renderPage = () => {
    switch (activePage) {

      // --------------------- Dashboard ---------------------
      case "Dashboard":
        return (
          <div className="space-y-10">

            {/* Greeting */}
            <div className="text-2xl font-semibold text-gray-800">
              Welcome back 👋
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white shadow-sm rounded-2xl p-6 border">
                <p className="text-gray-500">Total Tasks</p>
                <p className="text-3xl font-bold mt-2">{tasks.length}</p>
              </div>

              <div className="bg-white shadow-sm rounded-2xl p-6 border">
                <p className="text-gray-500">Completed</p>
                <p className="text-3xl font-bold mt-2">
                  {tasks.filter((t) => t.status === "done").length}
                </p>
              </div>

              <div className="bg-white shadow-sm rounded-2xl p-6 border">
                <p className="text-gray-500">Pending</p>
                <p className="text-3xl font-bold mt-2">
                  {tasks.filter((t) => t.status === "pending").length}
                </p>
              </div>
            </div>

            {/* Tasks Preview */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Recent Tasks</h2>
              <div className="space-y-3">
                {tasks.slice(0, 5).map((t) => (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-4 rounded-xl border shadow-sm flex justify-between"
                  >
                    <div>
                      <p className="font-medium text-gray-800">{t.title}</p>
                      {t.description && (
                        <p className="text-gray-600 text-sm">{t.description}</p>
                      )}
                    </div>

                    <span
  className={`inline-flex items-center justify-center text-xs px-3 py-1 rounded-full font-medium ${
    t.status === "done"
      ? "bg-green-100 text-green-700"
      : "bg-yellow-100 text-yellow-700"
  }`}
>
  {t.status}
</span>

                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        );

      // --------------------- Completed ---------------------
      case "Completed":
        return (
          <div className="space-y-3">
            {tasks.filter((t) => t.status === "done").map((t) => (
              <div key={t.id} className="bg-white p-4 rounded-xl shadow-sm border">
                <p className="line-through text-gray-500 font-semibold">{t.title}</p>
                {t.description && <p className="text-gray-500 text-sm">{t.description}</p>}
              </div>
            ))}
          </div>
        );

      // --------------------- Profile Section ---------------------
      case "Profile":
        return (
          <div className="max-w-lg">

            <div className="bg-white shadow-sm border rounded-2xl p-8 space-y-6">

              {/* Avatar */}
              <div className="flex justify-center">
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-gray-200 to-gray-300" />
              </div>

              {/* Basic Info */}
              <div>
                <p className="text-center text-xl font-semibold text-gray-800">
                  Your Profile
                </p>
                <p className="text-center text-gray-500 text-sm">
                  Manage your account details
                </p>
              </div>

              {/* User Info */}
              <div className="space-y-4">
                <div className="bg-gray-50 border rounded-xl p-4">
                  <p className="text-gray-500 text-sm">Username</p>
                  <p className="font-medium text-gray-800">
                    {localStorage.getItem("username") || "User"}
                  </p>
                </div>

                <div className="bg-gray-50 border rounded-xl p-4">
                  <p className="text-gray-500 text-sm">Email</p>
                  <p className="font-medium text-gray-800">
                    {localStorage.getItem("email") || "Not provided"}
                  </p>
                </div>

                <div className="bg-gray-50 border rounded-xl p-4">
                  <p className="text-gray-500 text-sm">Total Tasks</p>
                  <p className="font-medium text-gray-800">{tasks.length}</p>
                </div>

                <div className="bg-gray-50 border rounded-xl p-4">
                  <p className="text-gray-500 text-sm">Completed</p>
                  <p className="font-medium text-gray-800">
                    {tasks.filter((t) => t.status === "done").length}
                  </p>
                </div>

              </div>

            </div>
          </div>
        );

      // --------------------- Default: Tasks ---------------------
      default:
      case "Tasks":
        return (
          <>
            <div className="flex flex-wrap gap-4 mb-8">
              <input
                className="flex-1 border rounded-xl px-4 py-2.5 bg-white shadow-sm"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <div className="flex flex-wrap gap-4 mb-8">
                <div className="relative inline-block w-full sm:w-60">
                  <select
                    className="appearance-none w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 pr-10 shadow-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                  >
                    <option value="">All</option>
                    <option value="pending">Pending</option>
                    <option value="done">Done</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                    <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 12a1 1 0 01-.707-.293l-4-4a1 1 0 111.414-1.414L10 9.586l3.293-3.293a1 1 0 111.414 1.414l-4 4A1 1 0 0110 12z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>

                {/* Tag Filter */}
                <div className="relative inline-block w-full sm:w-60">
                  <select
                    className="appearance-none w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 pr-10 shadow-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
                    value={tagFilter}
                    onChange={(e) => setTagFilter(e.target.value)}
                  >
                    <option value="">All Tags</option>
                    <option value="work">Work</option>
                    <option value="personal">Personal</option>
                    <option value="urgent">Urgent</option>
                    {/* Add more tags as needed */}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                    <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 12a1 1 0 01-.707-.293l-4-4a1 1 0 111.414-1.414L10 9.586l3.293-3.293a1 1 0 111.414 1.414l-4 4A1 1 0 0110 12z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>

            </div>

            {/* Add Task */}
            <div className="flex flex-col sm:flex-row gap-4 bg-white p-5 rounded-2xl shadow-sm mb-10">
              <input
                className="flex-1 border rounded-xl px-4 py-2.5"
                placeholder="Task title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <input
                className="flex-1 border rounded-xl px-4 py-2.5"
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <button
                onClick={addTask}
                disabled={creating}
                className="px-6 py-3 bg-black text-white rounded-xl shadow-md hover:bg-black/80 transition"
              >
                {creating ? "Adding..." : "Add"}
              </button>
            </div>

            {/* Task List */}
            {loading ? (
              <div className="text-center text-gray-500">Loading tasks...</div>
            ) : (
              <div className="space-y-4">
                {tasks.length === 0 ? (
                  <div className="text-center text-gray-600">No tasks found</div>
                ) : (
                  tasks.map((t) => (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white p-5 rounded-xl shadow-sm border flex justify-between items-start"
                    >
                      <div>
                        <p
                          className={`text-lg font-semibold ${t.status === "done"
                              ? "line-through text-gray-500"
                              : "text-gray-800"
                            }`}
                        >
                          {t.title}
                        </p>
                        {t.description && (
                          <p className="text-gray-600 text-sm mt-1">{t.description}</p>
                        )}
                        {t.tags && t.tags.length > 0 && (
                          <div className="flex flex-wrap mt-2 gap-2">
                            {t.tags.map((tag, idx) => (
                              <span key={idx} className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full text-xs">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="space-x-2">
                        <button
                          onClick={() => toggleTask(t.id)}
                          className="px-3 py-1.5 border rounded-lg hover:bg-gray-100"
                        >
                          {t.status === "done" ? "Undo" : "Done"}
                        </button>
                        <button
                          onClick={() => setEditingTask(t)}
                          className="px-3 py-1.5 border rounded-lg hover:bg-gray-100"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteTask(t.id)}
                          className="px-3 py-1.5 border border-red-300 text-red-600 rounded-lg hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            )}
            <AnimatePresence>
  {editingTask && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white p-6 rounded-2xl w-full max-w-md shadow-xl"
      >
        <h3 className="text-xl font-bold mb-4">Edit Task</h3>

        <input
          className="w-full border rounded-xl px-4 py-2.5 mb-3"
          value={editingTask.title}
          onChange={(e) =>
            setEditingTask({ ...editingTask, title: e.target.value })
          }
        />

        <input
          className="w-full border rounded-xl px-4 py-2.5 mb-4"
          value={editingTask.description || ""}
          onChange={(e) =>
            setEditingTask({ ...editingTask, description: e.target.value })
          }
        />

        <div className="flex gap-3">
          <button
            onClick={editTask}
            className="flex-1 bg-black text-white py-2.5 rounded-xl"
          >
            Save
          </button>
          <button
            onClick={() => setEditingTask(null)}
            className="flex-1 border py-2.5 rounded-xl"
          >
            Cancel
          </button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

          </>
        );
    }
  };



  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 240 : 70 }}
        className="bg-white border-r shadow-sm p-4 flex flex-col"
      >
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="mb-6 text-gray-700 hover:bg-gray-100 p-2 rounded-xl transition"
        >
          {sidebarOpen ? "←" : "→"}
        </button>

        <nav className="space-y-3">
          {["Dashboard", "Tasks", "Completed", "Profile"].map((i) => (
            <div
              key={i}
              onClick={() => setActivePage(i)}
              className={`px-3 py-2 rounded-lg cursor-pointer transition ${activePage === i
                ? "bg-black text-white"
                : "text-gray-700 hover:bg-gray-100"
                }`}
            >
              {sidebarOpen ? i : i.charAt(0)}
            </div>
          ))}
        </nav>

        <div className="mt-auto">
          <button
            onClick={logout}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-red-100 text-red-600"
          >
            {sidebarOpen ? "Logout" : "⎋"}
          </button>
        </div>
      </motion.aside>

      {/* Main content */}
      <div className="flex-1 p-10 overflow-y-auto">
        <h1 className="text-3xl font-bold mb-10">{activePage}</h1>
        {renderPage()}
      </div>
    </div>
  );
}

